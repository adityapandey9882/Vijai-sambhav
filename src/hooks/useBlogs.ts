"use client";

import { useEffect, useMemo } from "react";
import { CMS_STORAGE_KEYS, defaultCmsData } from "@/data/default-cms";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { addItem, deleteItem, updateItem } from "@/utils/localStorage";
import type { Blog } from "@/types/cms";

function normalizeBlog(item: Blog): Blog {
  return {
    ...item,
    isActive: item.isActive !== false,
  };
}

export function useBlogs() {
  const [storedBlogs, setBlogs] = useLocalStorage<Blog[]>(
    CMS_STORAGE_KEYS.blogs,
    defaultCmsData.blogs,
  );
  const allBlogs = useMemo(() => storedBlogs.map((item) => normalizeBlog(item)), [storedBlogs]);
  const activeBlogs = useMemo(() => allBlogs.filter((item) => item.isActive), [allBlogs]);

  useEffect(() => {
    const needsMigration = storedBlogs.some((item) => typeof item.isActive !== "boolean");
    if (needsMigration) {
      setBlogs(allBlogs);
    }
  }, [allBlogs, setBlogs, storedBlogs]);

  return {
    blogs: activeBlogs,
    allBlogs,
    setBlogs,
    addBlog: (item: Omit<Blog, "id"> | Blog) => {
      const nextItem = normalizeBlog(addItem<Blog>(CMS_STORAGE_KEYS.blogs, item as Blog, "blog"));
      setBlogs((current) => [...current, nextItem].map((blog) => normalizeBlog(blog)));
      return nextItem;
    },
    updateBlog: (id: string, updatedItem: Partial<Blog>) => {
      const nextItem = updateItem<Blog>(CMS_STORAGE_KEYS.blogs, id, updatedItem);
      setBlogs((current) =>
        current.map((item) => normalizeBlog(item.id === id ? { ...item, ...updatedItem } : item)),
      );
      return nextItem ? normalizeBlog(nextItem) : null;
    },
    deleteBlog: (id: string) => {
      deleteItem<Blog>(CMS_STORAGE_KEYS.blogs, id);
      setBlogs((current) => current.filter((item) => item.id !== id));
    },
  };
}
