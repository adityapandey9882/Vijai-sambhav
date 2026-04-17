import type { Blog, Event } from "@/types/cms";
import { isValidImage } from "@/utils/validateImage";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDisplayDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getBlogSlug(blog: Blog) {
  return `${slugify(blog.title)}-${blog.id.slice(-6)}`;
}

export function findBlogBySlug(blogs: Blog[], slug: string) {
  return blogs.find((blog) => getBlogSlug(blog) === slug) ?? null;
}

export function groupEventsByCategory(events: Event[]) {
  return events.reduce<Record<string, Event[]>>((acc, event) => {
    if (!acc[event.category]) {
      acc[event.category] = [];
    }

    acc[event.category].push(event);
    return acc;
  }, {});
}

export function getCategorySlug(category: string) {
  return slugify(category);
}

export function getEventsForCategory(events: Event[], categorySlug: string) {
  return events.filter((event) => getCategorySlug(event.category) === categorySlug);
}

export function getEventImages(event: Event) {
  const legacyImage = typeof event.image === "string" ? event.image : "";
  const normalized = [...(event.images ?? []), legacyImage]
    .map((image) => image.trim())
    .filter((image, index, arr) => image.length > 0 && arr.indexOf(image) === index)
    .filter((image) => isValidImage(image));

  return normalized;
}

export function getEventPrimaryImage(event: Event, fallback = "/images/placeholder.jpg") {
  return getEventImages(event)[0] ?? fallback;
}
