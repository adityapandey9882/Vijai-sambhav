"use client";

import Image from "next/image";
import Link from "next/link";
import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { Check, Trash2, Upload } from "lucide-react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminTextarea,
} from "@/components/admin/AdminCard";
import AdminNotice from "@/components/admin/AdminNotice";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useBlogs } from "@/hooks/useBlogs";
import { useEvents } from "@/hooks/useEvents";
import { useGallery } from "@/hooks/useGallery";
import { useHomepageContent } from "@/hooks/useCmsContent";
import { dedupeById } from "@/utils/dedupeById";
import { getEventPrimaryImage } from "@/utils/cms";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";

function SelectionCard({
  selected,
  onToggle,
  title,
  subtitle,
  image,
  onPreview,
}: {
  selected: boolean;
  onToggle: (checked: boolean) => void;
  title: string;
  subtitle: string;
  image?: string;
  onPreview?: () => void;
}) {
  return (
    <label
      className={`admin-record-card flex cursor-pointer items-start gap-3 p-4 text-sm ${
        selected
          ? "border-primary bg-primary/5 ring-1 ring-primary/20"
          : "hover:border-slate-300"
      }`}
    >
      <input
        type="checkbox"
        checked={selected}
        onChange={(inputEvent) => onToggle(inputEvent.target.checked)}
        className="sr-only"
      />
      <span
        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
          selected ? "border-primary bg-primary text-white" : "border-slate-300 bg-white"
        }`}
      >
        {selected ? <Check className="h-3.5 w-3.5" /> : null}
      </span>

      {image ? (
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onPreview?.();
          }}
          className="admin-image-frame relative h-12 w-16 shrink-0 rounded-lg"
        >
          <Image src={image} alt={title} fill unoptimized className="object-cover" />
        </button>
      ) : null}

      <span className="min-w-0">
        <span className="block font-bold text-slate-900">{title}</span>
        <span className="line-clamp-2 text-slate-500">{subtitle}</span>
      </span>
    </label>
  );
}

export default function AdminHomepagePage() {
  const { homepage, setHomepage } = useHomepageContent();
  const { allEvents } = useEvents();
  const { allBlogs } = useBlogs();
  const { allGallery } = useGallery();
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const aboutImageInputRef = useRef<HTMLInputElement | null>(null);
  const sliderImageInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const selectedEventIds = useMemo(
    () => new Set(homepage.upcomingEventIds),
    [homepage.upcomingEventIds],
  );
  const selectedBlogIds = useMemo(
    () => new Set(homepage.blogPreviewIds),
    [homepage.blogPreviewIds],
  );
  const selectedGalleryIds = useMemo(
    () => new Set(homepage.galleryPreviewIds),
    [homepage.galleryPreviewIds],
  );
  const uniqueEvents = useMemo(() => dedupeById(allEvents), [allEvents]);

  function toggleIdInList(ids: string[], targetId: string, checked: boolean) {
    return checked
      ? Array.from(new Set([...ids, targetId]))
      : ids.filter((id) => id !== targetId);
  }

  async function toDataUrl(file: File) {
    return fileToDataUrl(file, {
      maxWidth: 1600,
      maxHeight: 1600,
      quality: 0.74,
      maxChars: 320_000,
    });
  }

  async function handleAboutImageUpload(event: ChangeEvent<HTMLInputElement>) {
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
      const image = await toDataUrl(file);
      setHomepage({ ...homepage, aboutImage: image });
      setError(null);
    } catch {
      setError("Image upload failed. Please try again.");
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  async function handleSliderImageUpload(slideId: string, event: ChangeEvent<HTMLInputElement>) {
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
      const image = await toDataUrl(file);
      setHomepage({
        ...homepage,
        sliderImages: homepage.sliderImages.map((item) =>
          item.id === slideId ? { ...item, image } : item,
        ),
      });
      setError(null);
    } catch {
      setError("Image upload failed. Please try again.");
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  function saveHomepage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!homepage.heroHeading.trim() || !homepage.aboutHeading.trim() || !homepage.aboutImage.trim()) {
      setError("Hero heading, about heading, and about image are required.");
      setSuccess(null);
      return;
    }

    try {
      setHomepage({ ...homepage });
      setSuccess("Homepage content updated.");
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Homepage Content"
        description="Manage hero copy, homepage previews, about intro, and the Meet Our Experts section."
      />

      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <form onSubmit={saveHomepage} className="space-y-6">
        <AdminCard className="space-y-5">
          <h2 className="text-xl font-black text-slate-900">Hero and About</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <AdminField label="Hero Heading">
              <AdminTextarea
                mode="text"
                value={homepage.heroHeading}
                onChange={(event) =>
                  setHomepage({ ...homepage, heroHeading: event.target.value })
                }
              />
            </AdminField>
            <AdminField label="About Heading">
              <AdminTextarea
                mode="text"
                value={homepage.aboutHeading}
                onChange={(event) =>
                  setHomepage({ ...homepage, aboutHeading: event.target.value })
                }
              />
            </AdminField>
            <AdminField label="About Content">
              <AdminTextarea
                mode="text"
                value={homepage.aboutContent}
                onChange={(event) =>
                  setHomepage({ ...homepage, aboutContent: event.target.value })
                }
              />
            </AdminField>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">About Image</p>
                <button
                  type="button"
                  onClick={() => aboutImageInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  <Upload className="h-4 w-4" />
                  {homepage.aboutImage ? "Replace Image" : "Upload Image"}
                </button>
              </div>
              <input
                ref={aboutImageInputRef}
                type="file"
                accept="image/*"
                onChange={handleAboutImageUpload}
                className="hidden"
              />
              {homepage.aboutImage ? (
                <div className="admin-image-frame">
                  <button
                    type="button"
                    onClick={() => setActivePreviewImage(homepage.aboutImage)}
                    className="relative block h-44 w-full"
                  >
                    <Image src={homepage.aboutImage} alt="About upload preview" fill unoptimized className="object-cover" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHomepage({ ...homepage, aboutImage: "" })}
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white"
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => aboutImageInputRef.current?.click()}
                  className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
                >
                  <Upload className="h-5 w-5 text-slate-500" />
                  <span className="mt-2 text-sm font-semibold text-slate-700">Upload about image</span>
                  <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                </button>
              )}
            </div>
          </div>
          <div className="flex justify-start sm:justify-end">
            <AdminButton type="submit" className="w-full sm:w-auto">Save Homepage Content</AdminButton>
          </div>
        </AdminCard>

        <AdminCard className="space-y-5">
          <h2 className="text-xl font-black text-slate-900">Slider Images</h2>
          <div className="space-y-4">
            {homepage.sliderImages.map((slide, index) => (
              <div key={slide.id} className="space-y-4 rounded-xl border border-slate-200 p-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  <AdminField label={`Slide ${index + 1} Title`}>
                    <AdminInput
                      mode="text"
                      value={slide.title}
                      onChange={(event) =>
                        setHomepage({
                          ...homepage,
                          sliderImages: homepage.sliderImages.map((item) =>
                            item.id === slide.id ? { ...item, title: event.target.value } : item,
                          ),
                        })
                      }
                    />
                  </AdminField>
                  <AdminField label="Slide Tag">
                    <AdminInput
                      mode="text"
                      value={slide.tag}
                      onChange={(event) =>
                        setHomepage({
                          ...homepage,
                          sliderImages: homepage.sliderImages.map((item) =>
                            item.id === slide.id ? { ...item, tag: event.target.value } : item,
                          ),
                        })
                      }
                    />
                  </AdminField>
                </div>
                <AdminField label="Subtitle">
                  <AdminTextarea
                    mode="text"
                    value={slide.subtitle}
                    onChange={(event) =>
                      setHomepage({
                        ...homepage,
                        sliderImages: homepage.sliderImages.map((item) =>
                          item.id === slide.id ? { ...item, subtitle: event.target.value } : item,
                        ),
                      })
                    }
                  />
                </AdminField>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Slide Image</p>
                    <button
                      type="button"
                      onClick={() => sliderImageInputRefs.current[slide.id]?.click()}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                    >
                      <Upload className="h-4 w-4" />
                      {slide.image ? "Replace Image" : "Upload Image"}
                    </button>
                  </div>

                  <input
                    ref={(input) => {
                      sliderImageInputRefs.current[slide.id] = input;
                    }}
                    type="file"
                    accept="image/*"
                    onChange={(event) => handleSliderImageUpload(slide.id, event)}
                    className="hidden"
                  />

                  {slide.image ? (
                    <div className="admin-image-frame">
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(slide.image)}
                        className="relative block h-40 w-full"
                      >
                        <Image src={slide.image} alt={`${slide.title} preview`} fill unoptimized className="object-cover" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setHomepage({
                            ...homepage,
                            sliderImages: homepage.sliderImages.map((item) =>
                              item.id === slide.id ? { ...item, image: "" } : item,
                            ),
                          })
                        }
                        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white"
                        aria-label="Remove image"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => sliderImageInputRefs.current[slide.id]?.click()}
                      className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
                    >
                      <Upload className="h-5 w-5 text-slate-500" />
                      <span className="mt-2 text-sm font-semibold text-slate-700">Upload slide image</span>
                      <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard className="space-y-5">
          <h2 className="text-xl font-black text-slate-900">Upcoming Event Preview</h2>
          <div className="grid gap-3 lg:grid-cols-2">
            {uniqueEvents.map((eventItem) => (
              <SelectionCard
                key={eventItem.id}
                selected={selectedEventIds.has(eventItem.id)}
                onToggle={(checked) =>
                  setHomepage({
                    ...homepage,
                    upcomingEventIds: toggleIdInList(homepage.upcomingEventIds, eventItem.id, checked),
                  })
                }
                title={eventItem.title}
                subtitle={eventItem.category}
                image={getEventPrimaryImage(eventItem)}
                onPreview={() => setActivePreviewImage(getEventPrimaryImage(eventItem))}
              />
            ))}
          </div>
        </AdminCard>

        <div className="grid gap-6 xl:grid-cols-2">
          <AdminCard className="space-y-5">
            <h2 className="text-xl font-black text-slate-900">Blog Preview Selection</h2>
            <div className="space-y-3">
              {allBlogs.map((blog) => (
                <SelectionCard
                  key={blog.id}
                  selected={selectedBlogIds.has(blog.id)}
                  onToggle={(checked) =>
                    setHomepage({
                      ...homepage,
                      blogPreviewIds: toggleIdInList(homepage.blogPreviewIds, blog.id, checked),
                    })
                  }
                  title={blog.title}
                  subtitle={blog.shortDescription}
                  image={blog.image}
                  onPreview={() => setActivePreviewImage(blog.image)}
                />
              ))}
            </div>
          </AdminCard>

          <AdminCard className="space-y-5">
            <h2 className="text-xl font-black text-slate-900">Gallery Preview Selection</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {allGallery.map((image) => (
                <SelectionCard
                  key={image.id}
                  selected={selectedGalleryIds.has(image.id)}
                  onToggle={(checked) =>
                    setHomepage({
                      ...homepage,
                      galleryPreviewIds: toggleIdInList(homepage.galleryPreviewIds, image.id, checked),
                    })
                  }
                  title="Gallery Image"
                  subtitle={image.id}
                  image={image.image}
                  onPreview={() => setActivePreviewImage(image.image)}
                />
              ))}
            </div>
          </AdminCard>
        </div>
      </form>

      <AdminCard className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-900">Meet Our Experts</h2>
            <p className="mt-2 text-sm text-slate-500">
              Open the dedicated experts workspace to add, edit, hide, or remove profiles.
            </p>
          </div>
          <Link
            href="/admin/experts"
            className="inline-flex w-full items-center justify-center rounded-xl bg-[linear-gradient(135deg,#253F8E_0%,#1A2D65_60%,#14224d_100%)] px-5 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(37,63,142,0.28)] transition duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            Open Experts Manager
          </Link>
        </div>
      </AdminCard>

      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
