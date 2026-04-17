import { cmsDefaultsByKey } from "@/data/default-cms";

const STORAGE_UPDATE_EVENT = "cms-storage-update";
const STORAGE_ERROR_MESSAGE =
  "Local website data storage is full. Remove old images/content or upload smaller images.";

function isQuotaExceededError(error: unknown) {
  return (
    error instanceof DOMException &&
    (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")
  );
}

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function cloneFallback<T>(key: string, fallback?: T): T {
  const baseValue = fallback ?? (cmsDefaultsByKey as Record<string, unknown>)[key];
  return JSON.parse(JSON.stringify(baseValue ?? [])) as T;
}

function readStorageValue<T>(key: string, fallback?: T): T {
  if (!canUseStorage()) {
    return cloneFallback(key, fallback);
  }

  const raw = window.localStorage.getItem(key);
  if (!raw) {
    const nextValue = cloneFallback<T>(key, fallback);
    window.localStorage.setItem(key, JSON.stringify(nextValue));
    return nextValue;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    const nextValue = cloneFallback<T>(key, fallback);
    window.localStorage.setItem(key, JSON.stringify(nextValue));
    return nextValue;
  }
}

export function generateId(prefix = "item") {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emitStorageUpdate(key: string) {
  if (!canUseStorage()) {
    return;
  }

  window.dispatchEvent(new CustomEvent(STORAGE_UPDATE_EVENT, { detail: { key } }));
}

export function getStorageValue<T>(key: string, fallback?: T): T {
  return readStorageValue<T>(key, fallback);
}

export function setStorageValue<T>(key: string, value: T) {
  if (!canUseStorage()) {
    return value;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    if (isQuotaExceededError(error)) {
      throw new Error(STORAGE_ERROR_MESSAGE);
    }

    throw error;
  }

  emitStorageUpdate(key);
  return value;
}

export function getData<T>(key: string): T[] {
  return readStorageValue<T[]>(key, []);
}

export function setData<T>(key: string, data: T[]) {
  return setStorageValue(key, data);
}

export function addItem<T extends { id?: string }>(
  key: string,
  item: T,
  prefix = "item",
) {
  const items = getData<T>(key);
  const existingIds = new Set(
    items
      .map((existingItem) => existingItem.id)
      .filter((id): id is string => Boolean(id)),
  );
  let nextId = item.id;

  while (!nextId || existingIds.has(nextId)) {
    nextId = generateId(prefix);
  }

  const nextItem = {
    ...item,
    id: nextId,
  } as T & { id: string };

  setData(key, [...items, nextItem]);
  return nextItem;
}

export function updateItem<T extends { id: string }>(
  key: string,
  id: string,
  updatedItem: Partial<T>,
) {
  const items = getData<T>(key);
  const nextItems = items.map((item) =>
    item.id === id ? { ...item, ...updatedItem } : item,
  );

  setData(key, nextItems);
  return nextItems.find((item) => item.id === id) ?? null;
}

export function deleteItem<T extends { id: string }>(key: string, id: string) {
  const nextItems = getData<T>(key).filter((item) => item.id !== id);
  setData(key, nextItems);
  return nextItems;
}

export { STORAGE_UPDATE_EVENT };

export function getStorageErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Unable to save content in local storage.";
}
