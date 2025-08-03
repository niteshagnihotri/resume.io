import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultResumeData } from "./helper";
import { ResumeData } from "./types";

// Configuration
const LOCAL_STORAGE_KEY = "resume-data";
const EXPIRY_HOURS = 24;


interface ResumeStore {
  data: ResumeData;
  timestamp: number;
  setData: (data: ResumeData) => void;
  reset: () => void;
}

// Helpers
function hasExpired(timestamp: number) {
  const now = Date.now();
  return now - timestamp > EXPIRY_HOURS * 60 * 60 * 1000;
}

function getInitialState(): Pick<ResumeStore, "data" | "timestamp"> {
  if (typeof window === "undefined") {
    return {
      data: defaultResumeData,
      timestamp: Date.now(),
    };
  }

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return { data: defaultResumeData, timestamp: Date.now() };

    const parsed = JSON.parse(raw);
    const state = parsed?.state;
    if (!state || hasExpired(state.timestamp)) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      return { data: defaultResumeData, timestamp: Date.now() };
    }

    return state;
  } catch {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    return { data: defaultResumeData, timestamp: Date.now() };
  }
}

// Zustand Store
export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      ...getInitialState(),
      setData: (data) =>
        set({
          data,
          timestamp: Date.now(),
        }),
      reset: () =>
        set({
          data: defaultResumeData,
          timestamp: Date.now(),
        }),
    }),
    {
      name: LOCAL_STORAGE_KEY,
      version: 1,
    }
  )
);