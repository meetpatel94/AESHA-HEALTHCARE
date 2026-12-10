/**
 * DEMO AUTHENTICATION SERVICE — frontend only.
 *
 * ⚠️  PHASE 1 NOTICE:
 * This module implements a DEMO login flow for UI/UX preview purposes only.
 * It does NOT provide real security. It must be replaced with a secure
 * backend API (server-side sessions / JWT, hashed credentials, rate limiting)
 * before any production launch.
 *
 * The `AuthApi` interface below is the isolation boundary: swapping in a real
 * backend later only requires providing a new implementation of this interface
 * (e.g. `HttpAuthApi` calling POST /api/auth/login) — no UI changes needed.
 *
 * Demo credentials are intentionally NOT stored as plaintext. A tiny
 * non-cryptographic digest is used purely so the sample values are not
 * readable at a glance; this is NOT a security measure and must never be
 * relied on outside of this demo.
 */

import type { DemoUser, UserRole } from '../types';

export interface LoginCredentials {
  identifier: string; // email or username
  password: string;
  remember?: boolean;
}

export interface AuthApi {
  login(credentials: LoginCredentials): Promise<DemoUser>;
  logout(): Promise<void>;
}

/* ----------------------- demo credential helpers ----------------------- */

/** Simple non-cryptographic digest — DEMO ONLY, not a security control. */
function demoDigest(value: string): string {
  let h1 = 0xdeadbeef ^ value.length;
  let h2 = 0x41c6ce57 ^ value.length;
  for (let i = 0; i < value.length; i++) {
    const ch = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

interface MockAccount {
  user: DemoUser;
  username: string;
  passwordDigest: string;
}

const DEMO_ACCOUNTS: MockAccount[] = [
  {
    user: {
      id: 'USR-DEMO-CUSTOMER',
      name: 'Demo Customer',
      email: 'customer@demo.aesha',
      role: 'customer',
      organisation: '[Editable Placeholder: Hospital / Diagnostic Centre]',
    },
    username: 'customer@demo.aesha',
    passwordDigest: demoDigest('AeshaDemo@123'),
  },
  {
    user: {
      id: 'USR-DEMO-ADMIN',
      name: 'Demo Admin',
      email: 'admin@demo.aesha',
      role: 'admin',
      organisation: 'Aesha Health Care',
    },
    username: 'admin@demo.aesha',
    passwordDigest: demoDigest('AeshaAdmin@123'),
  },
];

/** Development-only demo credentials surfaced on the login screen. */
export const DEMO_CREDENTIALS: { role: UserRole; label: string; identifier: string; password: string }[] = [
  {
    role: 'customer',
    label: 'Customer portal',
    identifier: 'customer@demo.aesha',
    password: 'AeshaDemo@123',
  },
  {
    role: 'admin',
    label: 'Admin dashboard',
    identifier: 'admin@demo.aesha',
    password: 'AeshaAdmin@123',
  },
];

export class DemoAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DemoAuthError';
  }
}

/* --------------------------- mock API impl --------------------------- */

export class DemoAuthApi implements AuthApi {
  async login({ identifier, password }: LoginCredentials): Promise<DemoUser> {
    // Simulate network latency for realistic loading states.
    await new Promise((resolve) => setTimeout(resolve, 650));

    const normalized = identifier.trim().toLowerCase();
    if (!normalized || !password) {
      throw new DemoAuthError('Please enter your email / username and password.');
    }

    const account = DEMO_ACCOUNTS.find((a) => a.username.toLowerCase() === normalized);
    if (!account || account.passwordDigest !== demoDigest(password)) {
      throw new DemoAuthError('Invalid demo credentials. Please check the demo accounts listed below.');
    }

    // Return a fresh copy so consumers cannot mutate the account store.
    return { ...account.user };
  }

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
}

/** Single shared instance — replace with `HttpAuthApi` when the backend lands. */
export const authApi: AuthApi = new DemoAuthApi();
