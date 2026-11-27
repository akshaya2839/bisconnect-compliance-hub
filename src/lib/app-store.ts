import { useSyncExternalStore } from "react";

// Per-device prototype state (no login): search history, recently viewed standards,
// saved standards and document checklist progress.
export type AppState = {
  history: string[];
  viewed: string[];
  bookmarks: string[];
  checklist: string[];
};

const KEY = "bisconnect:v1";
const EMPTY: AppState = { history: [], viewed: [], bookmarks: [], checklist: [] };

let state: AppState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    state = {
      history: strings(parsed["history"]),
      viewed: strings(parsed["viewed"]),
      bookmarks: strings(parsed["bookmarks"]),
      checklist: strings(parsed["checklist"]),
    };
  } catch {
    state = EMPTY;
  }
}

function update(next: AppState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable: keep the in-memory state for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AppState {
  load();
  return state;
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

function pushFront(list: string[], value: string, max: number): string[] {
  return [value, ...list.filter((v) => v.toLowerCase() !== value.toLowerCase())].slice(0, max);
}

function toggle(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export const appActions = {
  addSearch(query: string) {
    const q = query.trim();
    if (!q) return;
    load();
    update({ ...state, history: pushFront(state.history, q, 8) });
  },
  clearHistory() {
    load();
    update({ ...state, history: [] });
  },
  addViewed(productId: string) {
    load();
    if (state.viewed[0] === productId) return;
    update({ ...state, viewed: pushFront(state.viewed, productId, 6) });
  },
  toggleBookmark(productId: string) {
    load();
    update({ ...state, bookmarks: toggle(state.bookmarks, productId) });
  },
  toggleDoc(docId: string) {
    load();
    update({ ...state, checklist: toggle(state.checklist, docId) });
  },
  resetChecklist() {
    load();
    update({ ...state, checklist: [] });
  },
};
