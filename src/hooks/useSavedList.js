import { useSyncExternalStore } from 'react';

/* A list remembered in this browser. Falls back to memory when storage is blocked. */
const memory = {};
const listeners = new Set();
const subscribe = listener => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const read = key => {
  try {
    return localStorage.getItem(key) ?? memory[key] ?? '[]';
  } catch {
    return memory[key] ?? '[]';
  }
};
const parse = text => {
  try {
    const list = JSON.parse(text);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

export function useSavedList(key) {
  const list = parse(
    useSyncExternalStore(
      subscribe,
      () => read(key),
      () => '[]',
    ),
  );
  const save = next => {
    memory[key] = JSON.stringify(next);
    try {
      localStorage.setItem(key, memory[key]);
    } catch {
      /* kept in memory only */
    }
    listeners.forEach(listener => listener());
  };
  return [list, save];
}
