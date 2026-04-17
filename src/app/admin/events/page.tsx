"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  CalendarDays,
  Copy,
  Eye,
  EyeOff,
  Images,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
} from "@/components/admin/AdminCard";
import AdminNotice from "@/components/admin/AdminNotice";
import { useEvents } from "@/hooks/useEvents";
import type { Event } from "@/types/cms";
import { formatDisplayDate, getEventImages } from "@/utils/cms";
import { filesToDataUrls, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";
import { isValidImage } from "@/utils/validateImage";

const MAX_EVENT_IMAGES = 4;

const emptyEvent: Omit<Event, "id"> = {
  title: "",
  description: "",
  images: [],
  category: "",
  date: "",
  type: "upcoming",
  isActive: true,
};

function sortByDate(a: { date: string }, b: { date: string }) {
  return new Date(b.date).getTime() - new Date(a.date).getTime();
}

export default function AdminEventsPage() {
  const { allEvents, addEvent, updateEvent, deleteEvent } = useEvents();
  const [form, setForm] = useState<Omit<Event, "id">>(emptyEvent);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [activeImageIndexes, setActiveImageIndexes] = useState<Record<string, number>>({});
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("[data-admin-menu-root='true']")) {
        setOpenMenuId(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const upcomingEvents = useMemo(
    () => allEvents.filter((item) => item.type === "upcoming").sort(sortByDate),
    [allEvents],
  );
  const pastEvents = useMemo(
    () => allEvents.filter((item) => item.type === "past").sort(sortByDate),
    [allEvents],
  );

  useEffect(() => {
    if (!allEvents.some((event) => getEventImages(event).length > 1)) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveImageIndexes((current) => {
        const next = { ...current };

        allEvents.forEach((event) => {
          const images = getEventImages(event);
          if (images.length <= 1) {
            next[event.id] = 0;
            return;
          }

          next[event.id] = ((current[event.id] ?? 0) + 1) % images.length;
        });

        return next;
      });
    }, 3000);

    return () => window.clearInterval(timer);
  }, [allEvents]);

  function resetForm() {
    setForm(emptyEvent);
    setEditingId(null);
    setIsFormOpen(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleImagesUpload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) {
      return;
    }

    if (files.some((file) => !isImageFile(file))) {
      setError("Only image files are allowed.");
      setSuccess(null);
      event.target.value = "";
      return;
    }

    if (form.images.length >= MAX_EVENT_IMAGES) {
      setError(`Maximum ${MAX_EVENT_IMAGES} images are allowed per event.`);
      setSuccess(null);
      event.target.value = "";
      return;
    }

    const remainingSlots = MAX_EVENT_IMAGES - form.images.length;
    const selectedFiles = files.slice(0, remainingSlots);

    try {
      const uploadedImages = await filesToDataUrls(selectedFiles, {
        maxWidth: 1440,
        maxHeight: 1440,
        quality: 0.72,
        maxChars: 280_000,
      });
      setForm((current) => ({
        ...current,
        images: [...current.images, ...uploadedImages],
      }));

      if (files.length > remainingSlots) {
        setSuccess(
          `Only ${MAX_EVENT_IMAGES} images are allowed. Added first ${remainingSlots} image(s).`,
        );
      }
      setError(null);
    } catch {
      setError("Some images could not be uploaded. Please try again.");
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  function removeFormImage(index: number) {
    setForm((current) => ({
      ...current,
      images: current.images.filter((_, imageIndex) => imageIndex !== index),
    }));
  }

  function loadEventForEdit(item: Event) {
    if (editingId === item.id && isFormOpen) {
      resetForm();
      setOpenMenuId(null);
      return;
    }

    setEditingId(item.id);
    setIsFormOpen(true);
    setForm({
      title: item.title,
      description: item.description,
      images: getEventImages(item),
      category: item.category,
      date: item.date,
      type: item.type,
      isActive: item.isActive,
    });
    setOpenMenuId(null);
    setError(null);
    setSuccess(null);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function duplicateEvent(item: Event) {
    try {
      addEvent({
        title: `${item.title} (Copy)`,
        description: item.description,
        images: getEventImages(item),
        category: item.category,
        date: item.date,
        type: item.type,
        isActive: item.isActive,
      });
      setSuccess("Event duplicated.");
      setError(null);
      setOpenMenuId(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function toggleEventActive(item: Event) {
    try {
      updateEvent(item.id, { isActive: !item.isActive });
      setSuccess(item.isActive ? "Event moved to inactive." : "Event moved to active.");
      setError(null);
      if (editingId === item.id) {
        setForm((current) => ({ ...current, isActive: !item.isActive }));
      }
      setOpenMenuId(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleDelete(id: string) {
    try {
      deleteEvent(id);
      setSuccess("Event deleted.");
      setError(null);
      if (editingId === id) {
        resetForm();
      }
      setOpenMenuId(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.category.trim() ||
      !form.date.trim() ||
      !form.images.length
    ) {
      setError("Title, description, category, date, and at least one image are required.");
      setSuccess(null);
      return;
    }

    if (form.images.length > MAX_EVENT_IMAGES) {
      setError(`Maximum ${MAX_EVENT_IMAGES} images are allowed per event.`);
      setSuccess(null);
      return;
    }

    try {
      if (editingId) {
        updateEvent(editingId, form);
        setSuccess("Event updated.");
      } else {
        addEvent(form);
        setSuccess("Event created.");
      }

      setError(null);
      resetForm();
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function renderEventCard(item: Event) {
    const images = getEventImages(item);
    const currentIndex = activeImageIndexes[item.id] ?? 0;
    const previewImage = images[currentIndex] ?? "/images/placeholder.jpg";
    const safeImage = isValidImage(previewImage) ? previewImage : "/images/placeholder.jpg";
    const canRotate = images.length > 1;

    return (
      <article key={item.id} className="admin-record-card p-4">
        <div className="grid gap-4 lg:grid-cols-[11rem_1fr]">
          <div className="admin-image-frame">
            <button
              type="button"
              onClick={() => setActivePreviewImage(safeImage)}
              className="group relative block h-40 w-full cursor-zoom-in lg:h-full"
            >
              <Image
                src={safeImage}
                alt={item.title}
                fill
                unoptimized
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </button>

            <div className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              <Images className="h-3 w-3" />
              {images.length}
            </div>

            {canRotate ? (
              <div className="absolute bottom-2 left-2 flex gap-1">
                {images.map((_, index) => (
                  <span
                    key={`${item.id}-dot-${index}`}
                    className={`h-1.5 w-1.5 rounded-full ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
                  />
                ))}
              </div>
            ) : null}
          </div>

          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-black leading-snug text-slate-900">{item.title}</h3>

              <div data-admin-menu-root="true" className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenuId((current) => (current === item.id ? null : item.id))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-primary hover:text-primary"
                  aria-label="More options"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>

                {openMenuId === item.id ? (
                  <div className="admin-popover-surface absolute right-0 top-11 z-20 w-44">
                    <button
                      type="button"
                      onClick={() => loadEventForEdit(item)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit Event
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateEvent(item)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Copy className="h-4 w-4" />
                      Duplicate
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleEventActive(item)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      {item.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      {item.isActive ? "Set Inactive" : "Set Active"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
              <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                {item.category}
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                {item.type}
              </span>
              <span
                className={`rounded-full px-2 py-1 text-[10px] ${
                  item.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                }`}
              >
                {item.isActive ? "active" : "inactive"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDisplayDate(item.date)}
              </span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  function renderEventForm() {
    return (
      <div ref={formRef}>
        <AdminCard>
          <h2 className="text-xl font-black text-slate-900">
            {editingId ? "Edit Event" : "Add Event"}
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <AdminField label="Title">
              <AdminInput
                mode="text"
                placeholder="Event title"
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
              />
            </AdminField>

            <AdminField label="Description">
              <AdminTextarea
                mode="text"
                placeholder="Write a short but clear event summary"
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
              />
            </AdminField>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                  Event Images ({form.images.length}/{MAX_EVENT_IMAGES})
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  <Plus className="h-4 w-4" />
                  Add Images
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImagesUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
              >
                <Upload className="h-5 w-5 text-slate-500" />
                <span className="mt-2 text-sm font-semibold text-slate-700">
                  Upload event images
                </span>
                <span className="text-xs text-slate-500">
                  Maximum {MAX_EVENT_IMAGES} images (JPG, PNG, WEBP)
                </span>
              </button>

              {form.images.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {form.images.map((image, index) => (
                    <div
                      key={`${image}-${index}`}
                      className="admin-image-frame group"
                    >
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(image)}
                        className="relative block h-24 w-full cursor-zoom-in"
                      >
                        <Image src={image} alt={`Event upload ${index + 1}`} fill unoptimized className="object-cover" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFormImage(index)}
                        className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/80 text-white opacity-0 transition group-hover:opacity-100"
                        aria-label="Delete image"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
                  No images added yet.
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Category">
                <AdminInput
                  mode="text"
                  placeholder="Education, Healthcare, Community..."
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value })}
                />
              </AdminField>
              <AdminField label="Date">
                <AdminInput
                  type="date"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                />
              </AdminField>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Type">
                <AdminSelect
                  value={form.type}
                  onChange={(event) =>
                    setForm({ ...form, type: event.target.value as Event["type"] })
                  }
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="past">Past</option>
                </AdminSelect>
              </AdminField>
              <AdminField label="Status">
                <AdminSelect
                  value={form.isActive ? "active" : "inactive"}
                  onChange={(event) =>
                    setForm({ ...form, isActive: event.target.value === "active" })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </AdminSelect>
              </AdminField>
            </div>

            <div className="flex flex-wrap gap-3">
              <AdminButton type="submit" className="w-full sm:w-auto">
                {editingId ? "Update Event" : "Create Event"}
              </AdminButton>
              <AdminButton
                type="button"
                variant="secondary"
                onClick={resetForm}
                className="w-full sm:w-auto"
              >
                Cancel
              </AdminButton>
            </div>
          </form>
        </AdminCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Events"
        description="Manage upcoming and past events separately, control active status, and upload up to 4 images per event."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <div className="space-y-6">
        <AdminCard>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">All Events</h2>
              <p className="mt-1 text-sm text-slate-500">
                Upcoming and past events are separated. Active/inactive is controlled from 3-dot menu.
              </p>
            </div>
            <AdminButton
              type="button"
              className="w-full sm:w-auto"
              onClick={() => {
                if (editingId) {
                  resetForm();
                  return;
                }

                setIsFormOpen((current) => {
                  if (!current) {
                    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
                  }
                  return !current;
                });
              }}
            >
              {isFormOpen && !editingId ? "Close Form" : "Add Event"}
            </AdminButton>
          </div>

          <div className="mt-5 grid gap-6 xl:grid-cols-2">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Upcoming</h3>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
                  {upcomingEvents.length}
                </span>
              </div>
              {upcomingEvents.length ? (
                upcomingEvents.map((item) => renderEventCard(item))
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 px-3 py-4 text-sm text-slate-500">
                  No upcoming events yet.
                </p>
              )}
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Past</h3>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
                  {pastEvents.length}
                </span>
              </div>
              {pastEvents.length ? (
                pastEvents.map((item) => renderEventCard(item))
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 px-3 py-4 text-sm text-slate-500">
                  No past events yet.
                </p>
              )}
            </section>
          </div>
        </AdminCard>

        {isFormOpen ? renderEventForm() : null}
      </div>

      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
