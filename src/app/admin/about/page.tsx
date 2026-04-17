"use client";

import Image from "next/image";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminTextarea,
} from "@/components/admin/AdminCard";
import AdminNotice from "@/components/admin/AdminNotice";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useAboutContent } from "@/hooks/useCmsContent";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";

export default function AdminAboutPage() {
  const { about, setAbout } = useAboutContent();
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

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
        maxChars: 320_000,
      });
      setAbout((current) => ({ ...current, image }));
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!about.title.trim() || !about.image.trim() || !about.mission.trim() || !about.vision.trim()) {
      setError("Title, image, mission, and vision are required.");
      setSuccess(null);
      return;
    }

    try {
      setAbout({ ...about });
      setSuccess("About page updated.");
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="About Page"
        description="Update the public About page content and its lead image."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />
      <AdminCard>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <AdminField label="Title">
              <AdminTextarea
                mode="text"
                value={about.title}
                onChange={(event) => setAbout({ ...about, title: event.target.value })}
              />
            </AdminField>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Lead Image</p>
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  <Upload className="h-4 w-4" />
                  {about.image ? "Replace Image" : "Upload Image"}
                </button>
              </div>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              {about.image ? (
                <div className="admin-image-frame">
                  <button
                    type="button"
                    onClick={() => setActivePreviewImage(about.image)}
                    className="relative block h-44 w-full"
                  >
                    <Image src={about.image} alt="About upload preview" fill unoptimized className="object-cover" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAbout((current) => ({ ...current, image: "" }))}
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white"
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
                >
                  <Upload className="h-5 w-5 text-slate-500" />
                  <span className="mt-2 text-sm font-semibold text-slate-700">Upload about image</span>
                  <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                </button>
              )}
            </div>
            <AdminField label="Intro">
              <AdminTextarea
                mode="text"
                value={about.intro}
                onChange={(event) => setAbout({ ...about, intro: event.target.value })}
              />
            </AdminField>
            <AdminField label="Story">
              <AdminTextarea
                mode="text"
                value={about.story}
                onChange={(event) => setAbout({ ...about, story: event.target.value })}
              />
            </AdminField>
            <AdminField label="Mission">
              <AdminTextarea
                mode="text"
                value={about.mission}
                onChange={(event) => setAbout({ ...about, mission: event.target.value })}
              />
            </AdminField>
            <AdminField label="Vision">
              <AdminTextarea
                mode="text"
                value={about.vision}
                onChange={(event) => setAbout({ ...about, vision: event.target.value })}
              />
            </AdminField>
          </div>
          <div className="flex justify-start sm:justify-end">
            <AdminButton type="submit" className="w-full sm:w-auto">Save About Page</AdminButton>
          </div>
        </form>
      </AdminCard>
      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
