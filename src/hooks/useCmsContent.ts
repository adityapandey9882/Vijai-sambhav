"use client";

import { useEffect, useMemo } from "react";
import { CMS_STORAGE_KEYS, defaultCmsData } from "@/data/default-cms";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { addItem, deleteItem, generateId } from "@/utils/localStorage";
import type {
  AboutContent,
  ContactContent,
  ContactSubmission,
  HomepageContent,
  MediaItem,
  WorkCategory,
  WorkItem,
} from "@/types/cms";

function normalizeMediaItem(item: MediaItem): MediaItem {
  return {
    ...item,
    isActive: item.isActive !== false,
  };
}

function normalizeWorkItem(item: WorkItem): WorkItem {
  return {
    ...item,
    isActive: item.isActive !== false,
  };
}

function normalizeWorkCategory(category: WorkCategory): WorkCategory {
  return {
    ...category,
    isActive: category.isActive !== false,
    items: (category.items ?? []).map((item) => normalizeWorkItem(item as WorkItem)),
  };
}

export function useHomepageContent() {
  const [homepage, setHomepage] = useLocalStorage<HomepageContent>(
    CMS_STORAGE_KEYS.homepage,
    defaultCmsData.homepage,
  );

  return { homepage, setHomepage };
}

export function useAboutContent() {
  const [about, setAbout] = useLocalStorage<AboutContent>(
    CMS_STORAGE_KEYS.about,
    defaultCmsData.about,
  );

  return { about, setAbout };
}

export function useWork() {
  const [storedWork, setWork] = useLocalStorage<WorkCategory[]>(
    CMS_STORAGE_KEYS.work,
    defaultCmsData.work,
  );
  const work = useMemo(
    () => storedWork.map((category) => normalizeWorkCategory(category)),
    [storedWork],
  );
  const activeWork = useMemo(
    () =>
      work
        .filter((category) => category.isActive)
        .map((category) => ({
          ...category,
          items: category.items.filter((item) => item.isActive),
        })),
    [work],
  );

  useEffect(() => {
    const needsMigration = storedWork.some(
      (category) =>
        typeof category.isActive !== "boolean" ||
        (category.items ?? []).some((item) => typeof item.isActive !== "boolean"),
    );
    if (needsMigration) {
      setWork(work);
    }
  }, [storedWork, setWork, work]);

  return {
    work,
    activeWork,
    setWork,
    addCategory: (category: Omit<WorkCategory, "id"> | WorkCategory) => {
      const nextCategory = normalizeWorkCategory({
        id: "id" in category && category.id ? category.id : generateId("work"),
        title: category.title,
        description: category.description,
        isActive: category.isActive !== false,
        items: category.items ?? [],
      } as WorkCategory);

      setWork((current) => [...current, nextCategory]);
      return nextCategory;
    },
    updateCategory: (id: string, updates: Partial<WorkCategory>) => {
      setWork((current) =>
        current.map((category) =>
          category.id === id ? { ...category, ...updates } : category,
        ),
      );
    },
    deleteCategory: (id: string) => {
      setWork((current) => current.filter((category) => category.id !== id));
    },
    addItem: (categoryId: string, item: Omit<WorkItem, "id"> | WorkItem) => {
      const nextItem = normalizeWorkItem({
        ...item,
        id: "id" in item && item.id ? item.id : generateId("work-item"),
        isActive: item.isActive !== false,
      } as WorkItem);
      setWork((current) =>
        current.map((category) =>
          category.id === categoryId
            ? { ...category, items: [...category.items, nextItem] }
            : category,
        ),
      );
      return nextItem;
    },
    updateItem: (
      categoryId: string,
      itemId: string,
      updates: Partial<WorkItem>,
    ) => {
      setWork((current) =>
        current.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                items: category.items.map((item) =>
                  item.id === itemId ? normalizeWorkItem({ ...item, ...updates }) : item,
                ),
              }
            : category,
        ),
      );
    },
    deleteItem: (categoryId: string, itemId: string) => {
      setWork((current) =>
        current.map((category) =>
          category.id === categoryId
            ? { ...category, items: category.items.filter((item) => item.id !== itemId) }
            : category,
        ),
      );
    },
  };
}

export function useMedia() {
  const [storedMedia, setMedia] = useLocalStorage<MediaItem[]>(
    CMS_STORAGE_KEYS.media,
    defaultCmsData.media,
  );
  const allMedia = useMemo(
    () => storedMedia.map((item) => normalizeMediaItem(item)),
    [storedMedia],
  );
  const activeMedia = useMemo(
    () => allMedia.filter((item) => item.isActive),
    [allMedia],
  );

  useEffect(() => {
    const needsMigration = storedMedia.some((item) => typeof item.isActive !== "boolean");
    if (needsMigration) {
      setMedia(allMedia);
    }
  }, [allMedia, setMedia, storedMedia]);

  return {
    media: activeMedia,
    allMedia,
    setMedia,
    addMedia: (item: Omit<MediaItem, "id"> | MediaItem) => {
      const nextItem = normalizeMediaItem(
        addItem<MediaItem>(CMS_STORAGE_KEYS.media, item as MediaItem, "media"),
      );
      setMedia((current) => [...current, nextItem].map((entry) => normalizeMediaItem(entry)));
      return nextItem;
    },
    updateMedia: (id: string, updates: Partial<MediaItem>) => {
      setMedia((current) =>
        current.map((item) =>
          normalizeMediaItem(item.id === id ? { ...item, ...updates } : item),
        ),
      );
    },
    deleteMedia: (id: string) => {
      deleteItem<MediaItem>(CMS_STORAGE_KEYS.media, id);
      setMedia((current) => current.filter((item) => item.id !== id));
    },
  };
}

export function useContactContent() {
  const [contact, setContact] = useLocalStorage<ContactContent>(
    CMS_STORAGE_KEYS.contact,
    defaultCmsData.contact,
  );
  const [submissions, setSubmissions] = useLocalStorage<ContactSubmission[]>(
    CMS_STORAGE_KEYS.contactSubmissions,
    defaultCmsData.contactSubmissions,
  );

  return {
    contact,
    setContact,
    submissions,
    addSubmission: (submission: Omit<ContactSubmission, "id" | "createdAt">) => {
      const nextItem: ContactSubmission = {
        ...submission,
        id: generateId("contact"),
        createdAt: new Date().toISOString(),
      };

      setSubmissions((current) => [...current, nextItem]);
      return nextItem;
    },
    updateSubmission: (id: string, updates: Partial<Omit<ContactSubmission, "id">>) => {
      setSubmissions((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                ...updates,
                id: item.id,
                createdAt: updates.createdAt ?? item.createdAt,
              }
            : item,
        ),
      );
    },
    deleteSubmission: (id: string) => {
      deleteItem<ContactSubmission>(CMS_STORAGE_KEYS.contactSubmissions, id);
      setSubmissions((current) => current.filter((item) => item.id !== id));
    },
  };
}
