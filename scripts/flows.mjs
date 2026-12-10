/**
 * Interactive flow tests: demo login, role-based redirects, logout,
 * director content save, and service request submission — all in jsdom.
 * Usage: node scripts/flows.mjs
 */
import { JSDOM } from 'jsdom';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fork } from 'node:child_process';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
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

const FLOWS = [
  { id: 'customer-login', url: '/login', seed: null },
  { id: 'invalid-login', url: '/login', seed: null },
  { id: 'guest-redirect', url: '/user/dashboard', seed: null },
  { id: 'role-guard', url: '/user/machines', seed: ADMIN },
  { id: 'director-save', url: '/admin/director-profile', seed: ADMIN },
  { id: 'logout', url: '/user/dashboard', seed: CUSTOMER },
  { id: 'raise-request', url: '/user/service-request', seed: CUSTOMER },
  { id: 'customer-nav', url: '/user/contracts', seed: CUSTOMER },
  { id: 'mobile-drawer', url: '/user/dashboard', seed: CUSTOMER },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function setValue(window, el, value) {
  const proto =
    el.tagName === 'TEXTAREA'
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
  setter.call(el, value);
  el.dispatchEvent(new window.Event('input', { bubbles: true }));
  el.dispatchEvent(new window.Event('change', { bubbles: true }));
}

function findButtonByText(root, text) {
  return [...root.querySelectorAll('button')].find((b) =>
    b.textContent.trim().includes(text)
  );
}

async function runFlow() {
  const flow = JSON.parse(process.env.SMOKE_FLOW);
  const errors = [];

  const dom = new JSDOM(
    '<!doctype html><html><head></head><body><div id="root"></div></body></html>',
    { url: `http://localhost${flow.url}`, pretendToBeVisual: true }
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
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = window.ResizeObserver || RO;
  class IO {
    constructor(cb) {
      this.cb = cb;
    }
    observe(t) {
      this.cb([{ isIntersecting: true, target: t, intersectionRatio: 1 }], this);
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  window.IntersectionObserver = window.IntersectionObserver || IO;
  window.scrollTo = () => {};
  window.Element.prototype.scrollIntoView =
    window.Element.prototype.scrollIntoView || (() => {});
  window.HTMLElement.prototype.scrollIntoView =
    window.HTMLElement.prototype.scrollIntoView || (() => {});

  if (flow.seed) {
    window.localStorage.setItem(
      'aesha.demo-auth.v1',
      JSON.stringify({ user: flow.seed })
    );
  }

  const capture = {
    ...console,
    error: (...args) => errors.push(`console.error: ${args.map(String).join(' ')}`),
    warn: (...args) => {
      const msg = args.map(String).join(' ');
      if (msg.includes('Download the React DevTools')) return;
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
    console: capture,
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
      /* getter-only global */
    }
  }

  window.addEventListener('error', (e) => errors.push(`window.error: ${e.message}`));

  await import(`${outfile}?flow=${flow.id}`);
  await sleep(500);

  const doc = window.document;
  const assert = (cond, msg) => {
    if (!cond) errors.push(`assert failed: ${msg}`);
  };

  switch (flow.id) {
    case 'customer-login': {
      const idInput = doc.getElementById('login-identifier');
      const pwInput = doc.getElementById('login-password');
      assert(idInput, 'email field missing');
      assert(pwInput, 'password field missing');
      setValue(window, idInput, 'customer@demo.aesha');
      setValue(window, pwInput, 'AeshaDemo@123');
      // Show/hide password button works?
      const eyeBtn = idInput
        .closest('form')
        ?.querySelector('button[aria-label*="password"]');
      assert(eyeBtn, 'show/hide password button missing');
      if (eyeBtn) {
        eyeBtn.click();
        await sleep(60);
        assert(
          doc.getElementById('login-password').type === 'text',
          'password did not become visible'
        );
      }
      const form = idInput.closest('form');
      form.dispatchEvent(
        new window.Event('submit', { bubbles: true, cancelable: true })
      );
      await sleep(1400); // demo auth latency ~650ms + navigation
      assert(
        window.location.pathname === '/user/dashboard',
        `expected /user/dashboard, got ${window.location.pathname}`
      );
      assert(
        doc.body.textContent.includes('Welcome back'),
        'dashboard welcome message missing'
      );
      break;
    }

    case 'invalid-login': {
      const idInput = doc.getElementById('login-identifier');
      const pwInput = doc.getElementById('login-password');
      setValue(window, idInput, 'customer@demo.aesha');
      setValue(window, pwInput, 'wrong-password');
      idInput
        .closest('form')
        .dispatchEvent(
          new window.Event('submit', { bubbles: true, cancelable: true })
        );
      await sleep(1200);
      assert(
        doc.body.textContent.includes('Invalid demo credentials'),
        'error message not shown for bad credentials'
      );
      assert(
        window.location.pathname === '/login',
        'should remain on /login after failed attempt'
      );
      break;
    }

    case 'guest-redirect': {
      assert(
        window.location.pathname === '/login',
        `guest should be redirected to /login, got ${window.location.pathname}`
      );
      assert(
        doc.body.textContent.includes('Sign in to your account'),
        'login page not rendered'
      );
      break;
    }

    case 'role-guard': {
      assert(
        window.location.pathname === '/admin/dashboard',
        `admin on customer route should redirect to /admin/dashboard, got ${window.location.pathname}`
      );
      break;
    }

    case 'director-save': {
      const nameField = doc.getElementById('d-name');
      assert(nameField, 'director name field missing');
      setValue(window, nameField, 'Test Director Name');
      await sleep(80);
      const form = nameField.closest('form');
      form.dispatchEvent(
        new window.Event('submit', { bubbles: true, cancelable: true })
      );
      await sleep(400);
      const stored = window.localStorage.getItem('aesha.director-content.v1');
      assert(
        stored && stored.includes('Test Director Name'),
        'director content not persisted to local storage'
      );
      assert(
        doc.body.textContent.includes('Director profile updated'),
        'success toast missing'
      );
      break;
    }

    case 'logout': {
      const logoutBtn = findButtonByText(doc, 'Logout');
      assert(logoutBtn, 'logout button missing');
      logoutBtn?.click();
      await sleep(900);
      assert(
        window.location.pathname === '/login',
        `after logout expected /login, got ${window.location.pathname}`
      );
      assert(
        !window.localStorage.getItem('aesha.demo-auth.v1'),
        'session not cleared on logout'
      );
      break;
    }

    case 'raise-request': {
      const fields = {
        'sr-customer': 'Demo Customer',
        'sr-hospital': 'Sample Hospital',
        'sr-model': 'Fujifilm Prima T',
        'sr-serial': 'DEMO-PRIMA-T-0001',
        'sr-description': 'Test breakdown description for smoke test.',
      };
      for (const [id, value] of Object.entries(fields)) {
        const el = doc.getElementById(id);
        assert(el, `field ${id} missing`);
        if (el) setValue(window, el, value);
      }
      const form = doc.getElementById('sr-customer').closest('form');
      form.dispatchEvent(
        new window.Event('submit', { bubbles: true, cancelable: true })
      );
      await sleep(1100);
      assert(
        doc.body.textContent.includes('Request received'),
        'success confirmation not shown'
      );
      assert(
        doc.body.textContent.includes('Service request submitted'),
        'toast not shown'
      );
      break;
    }

    case 'customer-nav': {
      // Sidebar navigation to another customer page
      const link = [...doc.querySelectorAll('a')].find(
        (a) => a.getAttribute('href') === '/user/service-request'
      );
      assert(link, 'sidebar link to raise request missing');
      link?.click();
      await sleep(500);
      assert(
        window.location.pathname === '/user/service-request',
        `nav failed, at ${window.location.pathname}`
      );
      assert(
        doc.getElementById('sr-customer'),
        'service request form not rendered after nav'
      );
      break;
    }

    case 'mobile-drawer': {
      const hamburger = doc.querySelector('button[aria-label="Open navigation"]');
      assert(hamburger, 'hamburger button missing');
      hamburger?.click();
      await sleep(500);
      const drawer = [...doc.querySelectorAll('aside')].find((a) =>
        a.className.includes('fixed')
      );
      assert(drawer, 'mobile drawer did not open');
      const profileLink = [...(drawer ?? doc).querySelectorAll('a')].find(
        (a) => a.getAttribute('href') === '/user/profile'
      );
      assert(profileLink, 'drawer link to profile missing');
      profileLink?.click();
      await sleep(500);
      assert(
        window.location.pathname === '/user/profile',
        `drawer navigation failed, at ${window.location.pathname}`
      );
      assert(doc.getElementById('pf-name'), 'profile page not rendered');
      break;
    }

    default:
      errors.push(`unknown flow ${flow.id}`);
  }

  if (errors.length) {
    console.log(JSON.stringify({ id: flow.id, errors }));
    process.exit(1);
  }
  console.log(JSON.stringify({ id: flow.id, errors: [] }));
  process.exit(0);
}

async function main() {
  if (process.env.SMOKE_FLOW) return runFlow();

  await esbuild.build({
    entryPoints: [path.join(__dirname, 'smokeEntry.tsx')],
    bundle: true,
    format: 'esm',
    platform: 'browser',
    jsx: 'automatic',
    loader: { '.tsx': 'tsx', '.ts': 'ts' },
    define: {
      'process.env.NODE_ENV': '"development"',
      'import.meta.env.DEV': 'true',
      'import.meta.env.PROD': 'false',
      'import.meta.env.MODE': '"development"',
    },
    outfile,
    logLevel: 'error',
  });

  const failures = [];
  for (const flow of FLOWS) {
    const result = await new Promise((resolve) => {
      const child = fork(fileURLToPath(import.meta.url), [], {
        env: { ...process.env, SMOKE_FLOW: JSON.stringify(flow) },
        stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
      });
      let out = '';
      let errOut = '';
      child.stdout.on('data', (d) => (out += d));
      child.stderr.on('data', (d) => (errOut += d));
      child.on('exit', (code) => resolve({ code, out, errOut }));
    });
    if (result.code !== 0) {
      failures.push({
        id: flow.id,
        detail: result.out.trim() || result.errOut.trim() || `exit ${result.code}`,
      });
      console.log(`✗ ${flow.id}`);
    } else {
      console.log(`✓ ${flow.id}`);
    }
  }

  if (failures.length) {
    console.error(`\nFLOW TEST FAILED — ${failures.length}/${FLOWS.length}:\n`);
    for (const f of failures) {
      console.error(` • ${f.id}\n     ${f.detail.split('\n').join('\n     ')}`);
    }
    process.exit(1);
  }
  console.log(`\nFLOW TEST PASSED — ${FLOWS.length} interactive flows OK.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
