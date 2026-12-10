import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { DEFAULT_DIRECTOR } from '../data/director';
import type { DirectorContent } from '../data/director';

const STORAGE_KEY = 'aesha.director-content.v1';

interface DirectorContextValue {
  director: DirectorContent;
  updateDirector: (patch: Partial<DirectorContent>) => void;
  resetDirector: () => void;
}

const DirectorContext = createContext<DirectorContextValue | null>(null);

function readStored(): DirectorContent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return { ...DEFAULT_DIRECTOR, ...(JSON.parse(raw) as Partial<DirectorContent>) };
  } catch {
    return null;
  }
}

/**
 * Holds the director profile content so the admin editor and the
 * public DirectorProfile section share one source of truth.
 * Phase 1 persists to localStorage for demonstration; a future CMS
 * replaces the storage layer with API calls.
 */
export const DirectorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [director, setDirector] = useState<DirectorContent>(DEFAULT_DIRECTOR);

  useEffect(() => {
    const stored = readStored();
    if (stored) setDirector(stored);
  }, []);

  const updateDirector = useCallback((patch: Partial<DirectorContent>) => {
    setDirector((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage failures in demo
      }
      return next;
    });
  }, []);

  const resetDirector = useCallback(() => {
    setDirector(DEFAULT_DIRECTOR);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(
    () => ({ director, updateDirector, resetDirector }),
    [director, updateDirector, resetDirector]
  );

  return (
    <DirectorContext.Provider value={value}>{children}</DirectorContext.Provider>
  );
};

export function useDirector(): DirectorContextValue {
  const ctx = useContext(DirectorContext);
  if (!ctx) {
    throw new Error('useDirector must be used within DirectorProvider');
  }
  return ctx;
}
