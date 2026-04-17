"use client";

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  Upload,
  GripVertical
} from "lucide-react";
import { Reorder } from "framer-motion";
import AdminActionMenu from "@/components/admin/AdminActionMenu";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
} from "@/components/admin/AdminCard";
import AdminNotice from "@/components/admin/AdminNotice";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useCompactAdminLayout } from "@/hooks/useCompactAdminLayout";
import { useMedia } from "@/hooks/useCmsContent";
import { useLongPressActivation } from "@/hooks/useLongPressActivation";
import type { MediaItem } from "@/types/cms";
import { formatDisplayDate } from "@/utils/cms";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";

const emptyMedia: Omit<MediaItem, "id"> = {
  title: "",
  content: "",
  image: "",
  source: "",
  date: "",
  link: "",
  isActive: true,
};

export default function AdminMediaPage() {
  const { allMedia, setMedia, addMedia, updateMedia, deleteMedia } = useMedia();
  const [form, setForm] = useState<Omit<MediaItem, "id">>(emptyMedia);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  const mediaItems = useMemo(() => [...allMedia], [allMedia]);
  const isCompactLayout = useCompactAdminLayout();
  const {
    activeId: armedCoverageId,
    setActiveId: setArmedCoverageId,
    bind: bindLongPress,
  } = useLongPressActivation({
    enabled: isCompactLayout,
    durationMs: 3000,
  });

  function resetForm() {
    setForm(emptyMedia);
    setEditingId(null);
    setIsFormOpen(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!isImageFile(file)) {
      setError("Only image files are allowed.");
      setSuccess(null);
      event.target.value = "";
      return;
    }

    try {
      const image = await fileToDataUrl(file, {
        maxWidth: 1600,
        maxHeight: 1600,
        quality: 0.74,
        maxChars: 300_000,
      });
      setForm((current) => ({ ...current, image }));
      setError(null);
    } catch {
      setError("Image upload failed. Please try again.");
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  function loadCoverageForEdit(item: MediaItem) {
    if (editingId === item.id && isFormOpen) {
      resetForm();
      return;
    }

    setEditingId(item.id);
    setIsFormOpen(true);
    setForm({
      title: item.title,
      content: item.content,
      image: item.image,
      source: item.source,
      date: item.date,
      link: item.link,
      isActive: item.isActive,
    });
    setError(null);
    setSuccess(null);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function toggleCoverageStatus(item: MediaItem) {
    try {
      updateMedia(item.id, { isActive: !item.isActive });
      setSuccess(item.isActive ? "Coverage moved to inactive." : "Coverage moved to active.");
      setError(null);
      if (editingId === item.id) {
        setForm((current) => ({ ...current, isActive: !item.isActive }));
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleDelete(id: string) {
    try {
      deleteMedia(id);
      setSuccess("Media coverage deleted.");
      setError(null);
      if (editingId === id) {
        resetForm();
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim() || !form.content.trim() || !form.image.trim() || !form.source.trim() || !form.date.trim()) {
      setError("Title, content, image, source, and date are required.");
      setSuccess(null);
      return;
    }

    try {
      if (editingId) {
        updateMedia(editingId, form);
        setSuccess("Media coverage updated.");
      } else {
        addMedia(form);
        setSuccess("Media coverage created.");
      }

      setError(null);
      resetForm();
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Media Coverage"
        description="Add coverage items with image upload, source/date info, and active status control."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <div className="space-y-6">
        <AdminCard className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-black text-slate-900">Media Coverage Actions</h2>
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
              {isFormOpen && !editingId ? "Close Form" : "Add Coverage"}
            </AdminButton>
          </div>

          {isFormOpen ? (
            <div ref={formRef}>
              <h3 className="text-lg font-black text-slate-900">
                {editingId ? "Edit Coverage" : "Add Coverage"}
              </h3>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <AdminField label="Title">
              <AdminInput
                mode="text"
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
              />
            </AdminField>

            <AdminField label="Content">
              <AdminTextarea
                mode="text"
                value={form.content}
                onChange={(event) => setForm({ ...form, content: event.target.value })}
              />
            </AdminField>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Coverage Image</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  <Upload className="h-4 w-4" />
                  {form.image ? "Replace Image" : "Upload Image"}
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {form.image ? (
                <div className="admin-image-frame">
                  <button
                    type="button"
                    onClick={() => setActivePreviewImage(form.image)}
                    className="relative block h-44 w-full"
                  >
                    <Image src={form.image} alt="Coverage upload preview" fill unoptimized className="object-cover" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((current) => ({ ...current, image: "" }))}
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white"
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-6 text-center"
                >
                  <Upload className="h-5 w-5 text-slate-500" />
                  <span className="mt-2 text-sm font-semibold text-slate-700">Upload coverage image</span>
                  <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Source">
                <AdminInput
                  mode="text"
                  value={form.source}
                  onChange={(event) => setForm({ ...form, source: event.target.value })}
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

            <AdminField label="External Link">
              <AdminInput
                type="url"
                value={form.link}
                onChange={(event) => setForm({ ...form, link: event.target.value })}
              />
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

            <div className="flex flex-wrap gap-3">
              <AdminButton type="submit" className="w-full sm:w-auto">
                {editingId ? "Update Coverage" : "Create Coverage"}
              </AdminButton>
              {editingId ? (
                <AdminButton
                  type="button"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  onClick={resetForm}
                >
                  Cancel Edit
                </AdminButton>
              ) : null}
            </div>
              </form>
            </div>
          ) : null}
        </AdminCard>

        <AdminCard>
          <h2 className="text-xl font-black text-slate-900">Coverage Items</h2>
          <Reorder.Group axis="y" values={mediaItems} onReorder={setMedia} className="mt-5 space-y-4">
            {mediaItems.length ? (
              mediaItems.map((item) => (
                <Reorder.Item 
                  key={item.id} 
                  value={item} 
                  dragListener={!isCompactLayout || armedCoverageId === item.id}
                  onDragEnd={() => setArmedCoverageId(null)}
                  {...bindLongPress(item.id)}
                  className={`admin-record-card p-4 relative group bg-white shadow-sm hover:shadow-md transition-shadow ${
                    !isCompactLayout ? "cursor-grab active:cursor-grabbing" : ""
                  } ${isCompactLayout && armedCoverageId === item.id ? "ring-2 ring-primary/20" : ""}`}
                >
                  {!isCompactLayout ? (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary transition-colors cursor-grab active:cursor-grabbing z-10 bg-white/80 p-1 rounded-md mb-8">
                      <GripVertical className="h-5 w-5" />
                    </div>
                  ) : null}
                  <div className={`grid gap-4 lg:grid-cols-[10rem_1fr] ${isCompactLayout ? "" : "pl-8"}`}>
                    <div className="admin-image-frame" onPointerDownCapture={(event) => event.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(item.image)}
                        className="relative block h-28 w-full overflow-hidden rounded-xl shadow-sm"
                      >
                        <Image src={item.image} alt={item.title} fill unoptimized className="object-cover" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-black leading-snug text-slate-900">{item.title}</h3>
                        {isCompactLayout ? (
                          <AdminActionMenu
                            items={[
                              {
                                label: item.isActive ? "Set Inactive" : "Set Active",
                                icon: item.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
                                onSelect: () => toggleCoverageStatus(item),
                              },
                              {
                                label: editingId === item.id && isFormOpen ? "Close Edit" : "Edit",
                                icon: <Pencil className="h-4 w-4" />,
                                onSelect: () => loadCoverageForEdit(item),
                              },
                              {
                                label: "Delete",
                                icon: <Trash2 className="h-4 w-4" />,
                                onSelect: () => handleDelete(item.id),
                                tone: "danger",
                              },
                            ]}
                          />
                        ) : null}
                      </div>

                      <p className="line-clamp-2 text-sm text-slate-600">{item.content}</p>

                      <div className="flex flex-wrap items-center justify-between gap-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                          <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                            {item.source}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                            {formatDisplayDate(item.date)}
                          </span>
                          <span
                            className={`rounded-full px-2 py-1 text-[10px] ${
                              item.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {item.isActive ? "active" : "inactive"}
                          </span>
                        </div>

                        {!isCompactLayout ? (
                          <div className="flex flex-wrap gap-2 relative z-10" onPointerDownCapture={(e) => e.stopPropagation()}>
                            <AdminButton
                              type="button"
                              variant={item.isActive ? "secondary" : "primary"}
                              onClick={() => toggleCoverageStatus(item)}
                            >
                              {item.isActive ? <EyeOff className="h-4 w-4 inline mr-1" /> : <Eye className="h-4 w-4 inline mr-1" />}
                              {item.isActive ? "Set Inactive" : "Set Active"}
                            </AdminButton>
                            <AdminButton
                              type="button"
                              variant="secondary"
                              onClick={() => loadCoverageForEdit(item)}
                            >
                              <Pencil className="h-4 w-4 inline mr-1" />
                              {editingId === item.id && isFormOpen ? "Close Edit" : "Edit"}
                            </AdminButton>
                            <AdminButton
                              type="button"
                              variant="danger"
                              onClick={() => handleDelete(item.id)}
                            >
                              <Trash2 className="h-4 w-4 inline mr-1" />
                              Delete
                            </AdminButton>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </Reorder.Item>
              ))
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
                No media coverage items available yet.
              </p>
            )}
          </Reorder.Group>
        </AdminCard>
      </div>
      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
