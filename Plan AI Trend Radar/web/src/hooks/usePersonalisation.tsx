import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type StoredPreferences = {
  saved: string[];
  understood: string[];
  lastVisit: string | null;
};

type Personalisation = StoredPreferences & {
  toggleSaved: (id: string) => void;
  toggleUnderstood: (id: string) => void;
  markUnderstood: (id: string) => void;
  isSaved: (id: string) => boolean;
  isUnderstood: (id: string) => boolean;
};

const STORAGE_KEY = "ai-trend-radar.preferences";
const emptyPreferences: StoredPreferences = {
  saved: [],
  understood: [],
  lastVisit: null,
};

function readPreferences(): StoredPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyPreferences;
    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    return {
      saved: Array.isArray(parsed.saved) ? parsed.saved : [],
      understood: Array.isArray(parsed.understood) ? parsed.understood : [],
      lastVisit: typeof parsed.lastVisit === "string" ? parsed.lastVisit : null,
    };
  } catch {
    return emptyPreferences;
  }
}

const PersonalisationContext = createContext<Personalisation | null>(null);

export function PersonalisationProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<StoredPreferences>(readPreferences);

  useEffect(() => {
    const next = { ...preferences, lastVisit: new Date().toISOString() };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Preferences remain available for this browser session.
    }
  }, [preferences.saved, preferences.understood]);

  const updateList = useCallback((key: "saved" | "understood", id: string, forceOn = false) => {
    setPreferences((current) => {
      const exists = current[key].includes(id);
      if (forceOn && exists) return current;
      return {
        ...current,
        [key]: exists ? current[key].filter((item) => item !== id) : [...current[key], id],
      };
    });
  }, []);

  const value = useMemo<Personalisation>(
    () => ({
      ...preferences,
      toggleSaved: (id) => updateList("saved", id),
      toggleUnderstood: (id) => updateList("understood", id),
      markUnderstood: (id) => updateList("understood", id, true),
      isSaved: (id) => preferences.saved.includes(id),
      isUnderstood: (id) => preferences.understood.includes(id),
    }),
    [preferences, updateList],
  );

  return (
    <PersonalisationContext.Provider value={value}>{children}</PersonalisationContext.Provider>
  );
}

export function usePersonalisation() {
  const context = useContext(PersonalisationContext);
  if (!context) {
    throw new Error("usePersonalisation must be used inside PersonalisationProvider");
  }
  return context;
}
