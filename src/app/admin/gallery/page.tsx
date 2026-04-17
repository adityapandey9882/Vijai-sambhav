"use client";

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, Pencil, Trash2, Upload, GripVertical } from "lucide-react";
import { Reorder } from "framer-motion";
import AdminActionMenu from "@/components/admin/AdminActionMenu";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminSelect,
} from "@/components/admin/AdminCard";
import AdminNotice from "@/components/admin/AdminNotice";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useCompactAdminLayout } from "@/hooks/useCompactAdminLayout";
import { useGallery } from "@/hooks/useGallery";
import { useLongPressActivation } from "@/hooks/useLongPressActivation";
import type { GalleryImage } from "@/types/cms";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";

const emptyImageForm = {
  image: "",
  isActive: true,
};

export default function AdminGalleryPage() {
  const { allGallery, setGallery, addImage, updateImage, deleteImage } = useGallery();
  const [form, setForm] = useState<Omit<GalleryImage, "id">>(emptyImageForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  const gallery = useMemo(() => [...allGallery], [allGallery]);
  const isCompactLayout = useCompactAdminLayout();
  const {
    activeId: armedImageId,
    setActiveId: setArmedImageId,
    bind: bindLongPress,
  } = useLongPressActivation({
    enabled: isCompactLayout,
    durationMs: 3000,
  });

  function resetForm() {
    setForm(emptyImageForm);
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

  function loadImageForEdit(item: GalleryImage) {
    if (editingId === item.id && isFormOpen) {
      resetForm();
      return;
    }

    setEditingId(item.id);
    setIsFormOpen(true);
    setForm({
      image: item.image,
      isActive: item.isActive,
    });
    setError(null);
    setSuccess(null);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function toggleImageStatus(item: GalleryImage) {
    try {
      updateImage(item.id, { isActive: !item.isActive });
      setSuccess(item.isActive ? "Image moved to inactive." : "Image moved to active.");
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
      deleteImage(id);
      setSuccess("Gallery image deleted.");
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

    if (!form.image.trim()) {
      setError("Please upload an image.");
      setSuccess(null);
      return;
    }

    try {
      if (editingId) {
        updateImage(editingId, form);
        setSuccess("Gallery image updated.");
      } else {
        addImage(form);
        setSuccess("Gallery image added.");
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
        title="Gallery"
        description="Showcase your foundation moments with image upload, status control, and quick 3-dot actions."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <div className="space-y-6">
        <AdminCard className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-black text-slate-900">Gallery Actions</h2>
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
              {isFormOpen && !editingId ? "Close Form" : "Add Image"}
            </AdminButton>
          </div>

          {isFormOpen ? (
            <div ref={formRef}>
              <h3 className="text-lg font-black text-slate-900">
                {editingId ? "Edit Image" : "Add Image"}
              </h3>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <AdminField label="Gallery Image">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  <Upload className="h-4 w-4" />
                  {form.image ? "Replace Image" : "Upload Image"}
                </button>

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
                      className="relative block h-48 w-full"
                    >
                      <Image src={form.image} alt="Gallery upload preview" fill unoptimized className="object-cover" />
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
                    <span className="mt-2 text-sm font-semibold text-slate-700">
                      Upload foundation gallery image
                    </span>
                    <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                  </button>
                )}
              </div>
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
                {editingId ? "Update Image" : "Add Image"}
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
          <h2 className="text-xl font-black text-slate-900">Current Gallery</h2>
          <Reorder.Group axis="y" values={gallery} onReorder={setGallery} className="mt-5 grid gap-4 lg:grid-cols-2">
            {gallery.length ? (
              gallery.map((item) => (
                <Reorder.Item 
                  key={item.id} 
                  value={item} 
                  dragListener={!isCompactLayout || armedImageId === item.id}
                  onDragEnd={() => setArmedImageId(null)}
                  {...bindLongPress(item.id)}
                  className={`admin-record-card p-4 relative group bg-white shadow-sm hover:shadow-md transition-shadow ${
                    !isCompactLayout ? "cursor-grab active:cursor-grabbing" : ""
                  } ${isCompactLayout && armedImageId === item.id ? "ring-2 ring-primary/20" : ""}`}
                >
                  {!isCompactLayout ? (
                    <div className="absolute left-3 top-3 text-slate-300 group-hover:text-primary transition-colors cursor-grab active:cursor-grabbing z-10 bg-white/80 p-1 rounded-md backdrop-blur-sm">
                      <GripVertical className="h-5 w-5" />
                    </div>
                  ) : null}
                  
                  <div className="admin-image-frame mt-2" onPointerDownCapture={(event) => event.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => setActivePreviewImage(item.image)}
                      className="relative block h-36 w-full overflow-hidden rounded-xl shadow-sm"
                    >
                      <Image src={item.image} alt="Gallery preview" fill unoptimized className="object-cover" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 relative z-10" onPointerDownCapture={(e) => e.stopPropagation()}>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${
                        item.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {item.isActive ? "active" : "inactive"}
                    </span>

                    {isCompactLayout ? (
                      <AdminActionMenu
                        items={[
                          {
                            label: item.isActive ? "Set Inactive" : "Set Active",
                            icon: item.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
                            onSelect: () => toggleImageStatus(item),
                          },
                          {
                            label: editingId === item.id && isFormOpen ? "Close Edit" : "Edit",
                            icon: <Pencil className="h-4 w-4" />,
                            onSelect: () => loadImageForEdit(item),
                          },
                          {
                            label: "Delete",
                            icon: <Trash2 className="h-4 w-4" />,
                            onSelect: () => handleDelete(item.id),
                            tone: "danger",
                          },
                        ]}
                      />
                    ) : (
                      <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        <AdminButton
                          type="button"
                          variant={item.isActive ? "secondary" : "primary"}
                          onClick={() => toggleImageStatus(item)}
                        >
                          {item.isActive ? <EyeOff className="h-4 w-4 inline mr-1" /> : <Eye className="h-4 w-4 inline mr-1" />}
                          {item.isActive ? "Set Inactive" : "Set Active"}
                        </AdminButton>
                        <AdminButton
                          type="button"
                          variant="secondary"
                          onClick={() => loadImageForEdit(item)}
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
                    )}
                  </div>
                </Reorder.Item>
              ))
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500 md:col-span-2">
                No gallery images available yet.
              </p>
            )}
          </Reorder.Group>
        </AdminCard>
      </div>
      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
