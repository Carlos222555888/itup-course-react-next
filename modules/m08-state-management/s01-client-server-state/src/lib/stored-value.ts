// # useStoredValue(), setStoredValue(): hydration-safe

import { useSyncExternalStore } from "react";
// A value saved in localStorage that components can read during render
// without hydration mismatches. Every component using a key re-renders when
// it changes - in this tab, or in another tab of the same site.
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // fired by changes in other tabs
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
// options[0] is the default: used on the server, during hydration, and when
// the saved value is missing or not one of the options
export function useStoredValue<T extends string>(
  key: string,
  options: readonly T[],
): T {
  const read = () => {
    const saved = localStorage.getItem(key);
    return options.find((option) => option === saved) ?? options[0];
  };
  return useSyncExternalStore(subscribe, read, () => options[0]);
}
export function setStoredValue(key: string, value: string) {
  localStorage.setItem(key, value);
  listeners.forEach((listener) => listener()); // the storage event skips this tab
}
