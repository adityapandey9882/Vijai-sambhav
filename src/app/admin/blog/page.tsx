"use client";

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Copy,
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
import { useBlogs } from "@/hooks/useBlogs";
import { useCompactAdminLayout } from "@/hooks/useCompactAdminLayout";
import { useLongPressActivation } from "@/hooks/useLongPressActivation";
import type { Blog } from "@/types/cms";
import { formatDisplayDate } from "@/utils/cms";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";

const emptyBlog: Omit<Blog, "id"> = {
  title: "",
  shortDescription: "",
  content: "",
  image: "",
  createdAt: "",
  isActive: true,
};

export default function AdminBlogPage() {
  const { allBlogs, setBlogs, addBlog, updateBlog, deleteBlog } = useBlogs();
  const [form, setForm] = useState<Omit<Blog, "id">>(emptyBlog);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  const blogs = useMemo(() => [...allBlogs], [allBlogs]);
  const isCompactLayout = useCompactAdminLayout();
  const {
    activeId: armedBlogId,
    setActiveId: setArmedBlogId,
    bind: bindLongPress,
  } = useLongPressActivation({
    enabled: isCompactLayout,
    durationMs: 3000,
  });

  function resetForm() {
    setForm(emptyBlog);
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
        maxChars: 320_000,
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

  function loadBlogForEdit(blog: Blog) {
    if (editingId === blog.id && isFormOpen) {
      resetForm();
      return;
    }
    setEditingId(blog.id);
    setIsFormOpen(true);
    setForm({
      title: blog.title,
      shortDescription: blog.shortDescription,
      content: blog.content,
      image: blog.image,
      createdAt: blog.createdAt,
      isActive: blog.isActive,
    });
    setError(null);
    setSuccess(null);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function duplicateBlog(blog: Blog) {
    try {
      addBlog({
        title: `${blog.title} (Copy)`,
        shortDescription: blog.shortDescription,
        content: blog.content,
        image: blog.image,
        createdAt: blog.createdAt,
        isActive: blog.isActive,
      });
      setSuccess("Blog duplicated.");
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function toggleBlogActive(blog: Blog) {
    try {
      updateBlog(blog.id, { isActive: !blog.isActive });
      setSuccess(blog.isActive ? "Blog moved to inactive." : "Blog moved to active.");
      setError(null);
      if (editingId === blog.id) {
        setForm((current) => ({ ...current, isActive: !blog.isActive }));
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleDelete(id: string) {
    try {
      deleteBlog(id);
      setSuccess("Blog deleted.");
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

    if (
      !form.title.trim() ||
      !form.shortDescription.trim() ||
      !form.content.trim() ||
      !form.image.trim() ||
      !form.createdAt.trim()
    ) {
      setError("Title, short description, full content, image, and date are required.");
      setSuccess(null);
      return;
    }

    try {
      if (editingId) {
        updateBlog(editingId, form);
        setSuccess("Blog updated.");
      } else {
        addBlog(form);
        setSuccess("Blog created.");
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
        title="Blog"
        description="Create and manage blog posts with image upload, active status control, and drag-and-drop ordering."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <div className="space-y-6">
        <AdminCard>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-4">
            <h2 className="text-xl font-black text-slate-900">All Blog Posts</h2>
            <AdminButton
              type="button"
              onClick={() => {
                if (editingId) {
                  resetForm();
                }
                setIsFormOpen((current) => {
                  if (!current) {
                    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
                  }
                  return !current;
                });
              }}
            >
              {isFormOpen && !editingId ? "Close Form" : "Add Blog"}
            </AdminButton>
          </div>
          <Reorder.Group axis="y" values={blogs} onReorder={setBlogs} className="mt-5 space-y-4">
            {blogs.length ? (
              blogs.map((blog) => (
                <Reorder.Item 
                  key={blog.id} 
                  value={blog} 
                  dragListener={!isCompactLayout || armedBlogId === blog.id}
                  onDragEnd={() => setArmedBlogId(null)}
                  {...bindLongPress(blog.id)}
                  className={`admin-record-card p-4 relative group bg-white shadow-sm hover:shadow-md transition-shadow ${
                    !isCompactLayout ? "cursor-grab active:cursor-grabbing" : ""
                  } ${isCompactLayout && armedBlogId === blog.id ? "ring-2 ring-primary/20" : ""}`}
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
                        onClick={() => setActivePreviewImage(blog.image)}
                        className="relative block h-28 w-full overflow-hidden rounded-xl shadow-sm"
                      >
                        <Image src={blog.image} alt={blog.title} fill unoptimized className="object-cover" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-black leading-snug text-slate-900">{blog.title}</h3>
                        {isCompactLayout ? (
                          <AdminActionMenu
                            items={[
                              {
                                label: blog.isActive ? "Set Inactive" : "Set Active",
                                icon: blog.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
                                onSelect: () => toggleBlogActive(blog),
                              },
                              {
                                label: editingId === blog.id && isFormOpen ? "Close Edit" : "Edit",
                                icon: <Pencil className="h-4 w-4" />,
                                onSelect: () => loadBlogForEdit(blog),
                              },
                              {
                                label: "Copy",
                                icon: <Copy className="h-4 w-4" />,
                                onSelect: () => duplicateBlog(blog),
                              },
                              {
                                label: "Delete",
                                icon: <Trash2 className="h-4 w-4" />,
                                onSelect: () => handleDelete(blog.id),
                                tone: "danger",
                              },
                            ]}
                          />
                        ) : null}
                      </div>

                      <p className="text-sm text-slate-600 line-clamp-2">{blog.shortDescription}</p>

                      <div className="flex flex-wrap items-center justify-between gap-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                          <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                            {formatDisplayDate(blog.createdAt)}
                          </span>
                          <span
                            className={`rounded-full px-2 py-1 text-[10px] ${
                              blog.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {blog.isActive ? "active" : "inactive"}
                          </span>
                        </div>

                        {!isCompactLayout ? (
                          <div className="flex flex-wrap gap-2 relative z-10" onPointerDownCapture={(e) => e.stopPropagation()}>
                            <AdminButton
                              type="button"
                              variant={blog.isActive ? "secondary" : "primary"}
                              onClick={() => toggleBlogActive(blog)}
                            >
                              {blog.isActive ? <EyeOff className="h-4 w-4 inline mr-1" /> : <Eye className="h-4 w-4 inline mr-1" />}
                              {blog.isActive ? "Set Inactive" : "Set Active"}
                            </AdminButton>
                            <AdminButton
                              type="button"
                              variant="secondary"
                              onClick={() => loadBlogForEdit(blog)}
                            >
                              <Pencil className="h-4 w-4 inline mr-1" />
                              {editingId === blog.id && isFormOpen ? "Close Edit" : "Edit"}
                            </AdminButton>
                            <AdminButton
                              type="button"
                              variant="secondary"
                              onClick={() => duplicateBlog(blog)}
                            >
                              <Copy className="h-4 w-4 inline mr-1" />
                              Copy
                            </AdminButton>
                            <AdminButton
                              type="button"
                              variant="danger"
                              onClick={() => handleDelete(blog.id)}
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
                No blog posts available yet.
              </p>
            )}
          </Reorder.Group>
        </AdminCard>

        {isFormOpen && (
          <div ref={formRef}>
            <AdminCard>
              <h2 className="text-xl font-black text-slate-900">
                {editingId ? "Edit Blog Post" : "Create Blog Post"}
              </h2>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <AdminField label="Title">
                  <AdminInput
                    mode="text"
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                  />
                </AdminField>

                <AdminField label="Short Description">
                  <AdminTextarea
                    mode="text"
                    value={form.shortDescription}
                    onChange={(event) => setForm({ ...form, shortDescription: event.target.value })}
                  />
                </AdminField>

                <AdminField label="Full Content">
                  <AdminTextarea
                    mode="text"
                    className="min-h-40"
                    value={form.content}
                    onChange={(event) => setForm({ ...form, content: event.target.value })}
                  />
                </AdminField>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Blog Image</p>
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
                        <Image src={form.image} alt="Blog upload preview" fill unoptimized className="object-cover" />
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
                      className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
                    >
                      <Upload className="h-5 w-5 text-slate-500" />
                      <span className="mt-2 text-sm font-semibold text-slate-700">Upload blog cover image</span>
                      <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                    </button>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <AdminField label="Created At">
                    <AdminInput
                      type="date"
                      value={form.createdAt}
                      onChange={(event) => setForm({ ...form, createdAt: event.target.value })}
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
                </div>

                <div className="flex flex-wrap gap-3">
                  <AdminButton type="submit" className="w-full sm:w-auto">
                    {editingId ? "Update Blog" : "Create Blog"}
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
        )}
      </div>
      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
