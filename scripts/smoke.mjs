/**
 * Smoke test: renders the built app inside jsdom across all routes and
 * fails if React logs errors/warnings or uncaught exceptions occur.
 * Each route runs in its own child process to keep memory bounded.
 * Usage: node scripts/smoke.mjs
 */
import { JSDOM } from 'jsdom';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fork } from 'node:child_process';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outfile = path.join(__dirname, '.smoke-bundle.mjs');

const CUSTOMER = {
  id: 'USR-DEMO-CUSTOMER',
  name: 'Demo Customer',
  email: 'customer@demo.aesha',
  role: 'customer',
  organisation: '[Hospital]',
};
const ADMIN = {
  id: 'USR-DEMO-ADMIN',
  name: 'Demo Admin',
  email: 'admin@demo.aesha',
  role: 'admin',
  organisation: 'Aesha Health Care',
};

const ROUTES = [
  { url: '/', seed: null },
  { url: '/products', seed: null },
  { url: '/services', seed: null },
  { url: '/about', seed: null },
  { url: '/contact', seed: null },
  { url: '/login', seed: null },
  { url: '/user/dashboard', seed: null },
  { url: '/admin/dashboard', seed: null },
  { url: '/user/dashboard', seed: CUSTOMER },
  { url: '/user/profile', seed: CUSTOMER },
  { url: '/user/machines', seed: CUSTOMER },
  { url: '/user/contracts', seed: CUSTOMER },
  { url: '/user/services', seed: CUSTOMER },
  { url: '/user/service-request', seed: CUSTOMER },
  { url: '/user/enquiries', seed: CUSTOMER },
  { url: '/user/support', seed: CUSTOMER },
  { url: '/admin/dashboard', seed: ADMIN },
  { url: '/admin/customers', seed: ADMIN },
  { url: '/admin/products', seed: ADMIN },
  { url: '/admin/machines', seed: ADMIN },
  { url: '/admin/contracts', seed: ADMIN },
  { url: '/admin/service-requests', seed: ADMIN },
  { url: '/admin/enquiries', seed: ADMIN },
  { url: '/admin/contact-messages', seed: ADMIN },
  { url: '/admin/director-profile', seed: ADMIN },
  { url: '/admin/website-content', seed: ADMIN },
  { url: '/admin/settings', seed: ADMIN },
  { url: '/definitely-not-a-page', seed: null },
];

/* ------------------------------------------------------------------ */
/* Child mode: run a single route                                      */
/* ------------------------------------------------------------------ */
async function runSingleRoute() {
  const route = JSON.parse(process.env.SMOKE_ROUTE);
  const errors = [];

  const dom = new JSDOM(
    '<!doctype html><html><head></head><body><div id="root"></div></body></html>',
    { url: `http://localhost${route.url}`, pretendToBeVisual: true }
  );
  const { window } = dom;

  window.matchMedia = window.matchMedia || ((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));

  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = window.ResizeObserver || ResizeObserverStub;

  class IntersectionObserverStub {
    constructor(callback) {
      this.callback = callback;
    }
    observe(target) {
      this.callback([{ isIntersecting: true, target, intersectionRatio: 1 }], this);
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  window.IntersectionObserver =
    window.IntersectionObserver || IntersectionObserverStub;

  window.scrollTo = () => {};
  window.Element.prototype.scrollIntoView =
    window.Element.prototype.scrollIntoView || (() => {});
  window.HTMLElement.prototype.scrollIntoView =
    window.HTMLElement.prototype.scrollIntoView || (() => {});

  if (route.seed) {
    window.localStorage.setItem(
      'aesha.demo-auth.v1',
      JSON.stringify({ user: route.seed })
    );
  }

  const captureConsole = {
    ...console,
    error: (...args) => {
      errors.push(`console.error: ${args.map(String).join(' ')}`);
    },
    warn: (...args) => {
      const msg = args.map(String).join(' ');
      if (msg.includes('Download the React DevTools')) return;
      // jsdom has no layout engine, so ResponsiveContainer measures 0×0 —
      // a real browser gives the charts explicit pixel heights.
      if (msg.includes('width(0) and height(0) of chart')) return;
      errors.push(`console.warn: ${msg}`);
    },
  };

  const globals = {
    window,
    document: window.document,
    localStorage: window.localStorage,
    sessionStorage: window.sessionStorage,
    location: window.location,
    history: window.history,
    navigator: window.navigator,
    HTMLElement: window.HTMLElement,
    Element: window.Element,
    Node: window.Node,
    SVGElement: window.SVGElement,
    MutationObserver: window.MutationObserver,
    ResizeObserver: window.ResizeObserver,
    IntersectionObserver: window.IntersectionObserver,
    matchMedia: window.matchMedia,
    requestAnimationFrame:
      window.requestAnimationFrame?.bind(window) ?? ((cb) => setTimeout(cb, 16)),
    cancelAnimationFrame:
      window.cancelAnimationFrame?.bind(window) ?? clearTimeout,
    getComputedStyle: window.getComputedStyle.bind(window),
    CustomEvent: window.CustomEvent,
    Event: window.Event,
    KeyboardEvent: window.KeyboardEvent,
    MouseEvent: window.MouseEvent,
    console: captureConsole,
  };

  for (const [key, value] of Object.entries(globals)) {
    try {
      Object.defineProperty(globalThis, key, {
        value,
        writable: true,
        configurable: true,
        enumerable: true,
      });
    } catch {
      // Getter-only global — skip.
    }
  }

  window.addEventListener('error', (e) => {
    errors.push(`window.error: ${e.message}`);
  });

  try {
    await import(`${outfile}?route=${encodeURIComponent(route.url)}`);
  } catch (e) {
    errors.push(`import: ${e && e.stack ? e.stack : e}`);
  }

  await new Promise((r) => setTimeout(r, 500));

  const rootHtml = window.document.getElementById('root')?.innerHTML ?? '';
  if (!rootHtml || rootHtml.length < 50) {
    errors.push('empty render (root has no content)');
  }

  const label = `${route.url}${route.seed ? ` (${route.seed.role})` : ' (guest)'}`;
  if (errors.length) {
    console.log(JSON.stringify({ label, errors }));
    process.exit(1);
  }
  console.log(JSON.stringify({ label, errors: [] }));
  process.exit(0);
}

/* ------------------------------------------------------------------ */
/* Parent mode: build bundle, then fork one child per route            */
/* ------------------------------------------------------------------ */
async function main() {
  if (process.env.SMOKE_ROUTE) {
    return runSingleRoute();
  }

  await esbuild.build({
    entryPoints: [path.join(__dirname, 'smokeEntry.tsx')],
    bundle: true,
    format: 'esm',
    platform: 'browser',
    jsx: 'automatic',
    loader: { '.tsx': 'tsx', '.ts': 'ts' },
    define: {
      'process.env.NODE_ENV': '"development"',
      // Vite injects these; emulate for the jsdom harness.
      'import.meta.env.DEV': 'true',
      'import.meta.env.PROD': 'false',
      'import.meta.env.MODE': '"development"',
    },
    outfile,
    logLevel: 'error',
  });

  const failures = [];
  for (const route of ROUTES) {
    const result = await new Promise((resolve) => {
      const child = fork(fileURLToPath(import.meta.url), [], {
        env: { ...process.env, SMOKE_ROUTE: JSON.stringify(route) },
        stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
      });
      let out = '';
      let errOut = '';
      child.stdout.on('data', (d) => (out += d));
      child.stderr.on('data', (d) => (errOut += d));
      child.on('exit', (code) => resolve({ code, out, errOut }));
    });

    const label = `${route.url}${route.seed ? ` (${route.seed.role})` : ' (guest)'}`;
    if (result.code !== 0) {
      let detail = result.out.trim();
      if (!detail) detail = result.errOut.trim() || `exit code ${result.code}`;
      failures.push({ label, detail });
      console.log(`✗ ${label}`);
    } else {
      console.log(`✓ ${label}`);
    }
  }

  if (failures.length) {
    console.error(`\nSMOKE TEST FAILED — ${failures.length}/${ROUTES.length} route(s) with issues:\n`);
    for (const f of failures) {
      console.error(` • ${f.label}`);
      console.error(
        f.detail
          .split('\n')
          .map((l) => `     ${l}`)
          .join('\n')
      );
    }
    process.exit(1);
  }
  console.log(
    `\nSMOKE TEST PASSED — ${ROUTES.length} routes rendered with no console errors.`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
