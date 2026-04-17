"use client";

import { useEffect, useMemo } from "react";
import { CMS_STORAGE_KEYS, defaultCmsData } from "@/data/default-cms";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { addItem, deleteItem, updateItem } from "@/utils/localStorage";
import { dedupeById } from "@/utils/dedupeById";
import type { Event } from "@/types/cms";
import { getEventImages } from "@/utils/cms";

function normalizeEvent(item: Event): Event {
  return {
    ...item,
    images: getEventImages(item),
    isActive: item.isActive !== false,
  };
}

export function useEvents() {
  const [events, setEvents] = useLocalStorage<Event[]>(
    CMS_STORAGE_KEYS.events,
    defaultCmsData.events,
  );

  const allEvents = useMemo(
    () => dedupeById(events).map((event) => normalizeEvent(event)),
    [events],
  );
  const activeEvents = useMemo(
    () => allEvents.filter((event) => event.isActive),
    [allEvents],
  );

  useEffect(() => {
    const needsMigration = events.some(
      (event) => !Array.isArray(event.images) || typeof event.isActive !== "boolean",
    );
    if (needsMigration) {
      setEvents(allEvents);
    }
  }, [events, allEvents, setEvents]);

  return {
    events: activeEvents,
    allEvents,
    setEvents,
    upcomingEvents: activeEvents.filter((event) => event.type === "upcoming"),
    pastEvents: activeEvents.filter((event) => event.type === "past"),
    addEvent: (item: Omit<Event, "id"> | Event) => {
      const nextItem = normalizeEvent(addItem<Event>(CMS_STORAGE_KEYS.events, item as Event, "event"));
      setEvents((current) =>
        dedupeById([...current, nextItem]).map((event) => normalizeEvent(event)),
      );
      return nextItem;
    },
    updateEvent: (id: string, updatedItem: Partial<Event>) => {
      const updated = updateItem<Event>(CMS_STORAGE_KEYS.events, id, updatedItem);
      const nextItem = updated ? normalizeEvent(updated) : null;
      setEvents((current) =>
        dedupeById(
          current.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)),
        ).map((event) => normalizeEvent(event)),
      );
      return nextItem;
    },
    deleteEvent: (id: string) => {
      deleteItem<Event>(CMS_STORAGE_KEYS.events, id);
      setEvents((current) => dedupeById(current.filter((item) => item.id !== id)));
    },
  };
}
