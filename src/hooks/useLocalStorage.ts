"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STORAGE_UPDATE_EVENT, getStorageValue, setStorageValue } from "@/utils/localStorage";

function areStorageValuesEqual<T>(first: T, second: T) {
  if (Object.is(first, second)) {
    return true;
  }

  try {
    return JSON.stringify(first) === JSON.stringify(second);
  } catch {
    return false;
  }
}

export function useLocalStorage<T>(key: string, fallback: T) {
  const fallbackRef = useRef(fallback);
  const [value, setValue] = useState<T>(fallback);
  const valueRef = useRef(value);

  useEffect(() => {
    fallbackRef.current = fallback;
  }, [fallback]);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const syncValue = useCallback((nextValue: T) => {
    setValue((current) => {
      if (areStorageValuesEqual(current, nextValue)) {
        valueRef.current = current;
        return current;
      }

      valueRef.current = nextValue;
      return nextValue;
    });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      syncValue(getStorageValue<T>(key, fallbackRef.current));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [key, syncValue]);

  useEffect(() => {
    const sync = (event: Event) => {
      if (event instanceof StorageEvent) {
        if (event.key && event.key !== key) {
          return;
        }
      } else {
        const customEvent = event as CustomEvent<{ key?: string }>;
        if (customEvent.detail?.key && customEvent.detail.key !== key) {
          return;
        }
      }

      syncValue(getStorageValue<T>(key, fallbackRef.current));
    };

    window.addEventListener("storage", sync);
    window.addEventListener(STORAGE_UPDATE_EVENT, sync as EventListener);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(STORAGE_UPDATE_EVENT, sync as EventListener);
    };
  }, [key, syncValue]);

  const updateValue = useCallback((nextValue: T | ((current: T) => T)) => {
    const resolvedValue =
      typeof nextValue === "function"
        ? (nextValue as (current: T) => T)(valueRef.current)
        : nextValue;

    if (areStorageValuesEqual(valueRef.current, resolvedValue)) {
      return valueRef.current;
    }

    valueRef.current = resolvedValue;
    setValue(resolvedValue);
    setStorageValue(key, resolvedValue);
    return resolvedValue;
  }, [key]);

  return [value, updateValue] as const;
}
