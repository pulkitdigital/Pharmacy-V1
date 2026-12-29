import { useSyncExternalStore } from 'react';

/* Current time, refreshed every minute. Null while a page is being built. */
let current = null,
  timer;
const listeners = new Set();
const subscribe = listener => {
  listeners.add(listener);
  timer ??= setInterval(() => {
    current = new Date();
    listeners.forEach(l => l());
  }, 60_000);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
};
export const useNow = () =>
  useSyncExternalStore(
    subscribe,
    () => (current ??= new Date()),
    () => null,
  );
