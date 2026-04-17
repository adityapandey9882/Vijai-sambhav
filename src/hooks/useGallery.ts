"use client";

import { useEffect, useMemo } from "react";
import { CMS_STORAGE_KEYS, defaultCmsData } from "@/data/default-cms";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { addItem, deleteItem, updateItem } from "@/utils/localStorage";
import type { GalleryImage } from "@/types/cms";

function normalizeImage(item: GalleryImage): GalleryImage {
  return {
    ...item,
    isActive: item.isActive !== false,
  };
}

export function useGallery() {
  const [storedGallery, setGallery] = useLocalStorage<GalleryImage[]>(
    CMS_STORAGE_KEYS.gallery,
    defaultCmsData.gallery,
  );
  const allGallery = useMemo(
    () => storedGallery.map((item) => normalizeImage(item)),
    [storedGallery],
  );
  const activeGallery = useMemo(
    () => allGallery.filter((item) => item.isActive),
    [allGallery],
  );

  useEffect(() => {
    const needsMigration = storedGallery.some((item) => typeof item.isActive !== "boolean");
    if (needsMigration) {
      setGallery(allGallery);
    }
  }, [allGallery, setGallery, storedGallery]);

  return {
    gallery: activeGallery,
    allGallery,
    setGallery,
    addImage: (item: Omit<GalleryImage, "id"> | GalleryImage) => {
      const nextItem = normalizeImage(addItem<GalleryImage>(
        CMS_STORAGE_KEYS.gallery,
        item as GalleryImage,
        "gallery",
      ));
      setGallery((current) => [...current, nextItem].map((image) => normalizeImage(image)));
      return nextItem;
    },
    updateImage: (id: string, updates: Partial<GalleryImage>) => {
      const nextItem = updateItem<GalleryImage>(CMS_STORAGE_KEYS.gallery, id, updates);
      setGallery((current) =>
        current.map((item) =>
          normalizeImage(item.id === id ? { ...item, ...updates } : item),
        ),
      );
      return nextItem ? normalizeImage(nextItem) : null;
    },
    deleteImage: (id: string) => {
      deleteItem<GalleryImage>(CMS_STORAGE_KEYS.gallery, id);
      setGallery((current) => current.filter((item) => item.id !== id));
    },
  };
}
