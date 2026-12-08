import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * In-browser editing.
 *
 * Press E in the deck to edit any title/text in place, or click a photo/logo
 * to point it at a different file. Edits are stored in this browser's
 * localStorage (per deck) and can be exported as JSON to be copied back into
 * the event file so they become permanent.
 */

type Overrides = Record<string, string>;

interface EditContextValue {
  editing: boolean;
  setEditing: (v: boolean) => void;
  overrides: Overrides;
  get: (key: string, fallback: string) => string;
  set: (key: string, value: string) => void;
  reset: () => void;
}

const EditContext = createContext<EditContextValue | null>(null);

export function EditProvider({ deckId, children }: { deckId: string; children: React.ReactNode }) {
  const storageKey = `aicamp-deck-edits:${deckId}`;
  const [editing, setEditing] = useState(false);
  const [overrides, setOverrides] = useState<Overrides>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(overrides));
  }, [overrides, storageKey]);

  const get = useCallback((key: string, fallback: string) => overrides[key] ?? fallback, [overrides]);
  const set = useCallback((key: string, value: string) => {
    setOverrides(prev => ({ ...prev, [key]: value }));
  }, []);
  const reset = useCallback(() => setOverrides({}), []);

  const value = useMemo(
    () => ({ editing, setEditing, overrides, get, set, reset }),
    [editing, overrides, get, set, reset],
  );
  return <EditContext.Provider value={value}>{children}</EditContext.Provider>;
}

export function useEdit() {
  const ctx = useContext(EditContext);
  if (!ctx) throw new Error('useEdit must be used inside <EditProvider>');
  return ctx;
}

/** Current slide id, so field keys can be written relative to the slide. */
export const SlideIdContext = createContext<string>('deck');

export function useFieldKey(path: string) {
  const slideId = useContext(SlideIdContext);
  return `${slideId}.${path}`;
}
