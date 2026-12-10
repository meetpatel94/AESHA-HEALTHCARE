import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { authApi } from '../auth/authService';
import type { DemoUser, UserRole } from '../types';

const STORAGE_KEY = 'aesha.demo-auth.v1';

interface AuthContextValue {
  user: DemoUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (identifier: string, password: string, remember?: boolean) => Promise<DemoUser>;
  logout: () => Promise<void>;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): DemoUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { user?: DemoUser };
    return parsed.user ?? null;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Hydrate demo session on mount (localStorage — demo only).
  useEffect(() => {
    setUser(readStoredUser());
    setIsLoading(false);
  }, []);

  const persist = useCallback((next: DemoUser | null) => {
    try {
      if (next) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: next }));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage unavailable — demo session simply won't persist.
    }
  }, []);

  const login = useCallback(
    async (identifier: string, password: string, remember = true) => {
      const loggedUser = await authApi.login({ identifier, password, remember });
      setUser(loggedUser);
      if (remember) persist(loggedUser);
      return loggedUser;
    },
    [persist]
  );

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
    persist(null);
  }, [persist]);

  const hasRole = useCallback(
    (role: UserRole) => user?.role === role,
    [user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      login,
      logout,
      hasRole,
    }),
    [user, isLoading, login, logout, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
