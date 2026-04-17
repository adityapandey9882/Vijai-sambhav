"use client";

import Image from "next/image";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { Eye, EyeOff, Pencil, Trash2, Upload } from "lucide-react";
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
import { useWork } from "@/hooks/useCmsContent";
import type { WorkItem } from "@/types/cms";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";

type WorkItemFormState = {
  title: string;
  description: string;
  image: string;
  isActive: boolean;
  editingItemId: string | null;
};

const emptyItemForm: WorkItemFormState = {
  title: "",
  description: "",
  image: "",
  isActive: true,
  editingItemId: null,
};

export default function AdminOurWorkPage() {
  const { work, addCategory, updateCategory, deleteCategory, addItem, updateItem, deleteItem } = useWork();
  const [categoryTitle, setCategoryTitle] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const [categoryIsActive, setCategoryIsActive] = useState(true);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [itemForms, setItemForms] = useState<Record<string, WorkItemFormState>>({});
  const [openItemFormCategoryIds, setOpenItemFormCategoryIds] = useState<Record<string, boolean>>({});
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const categoryFormRef = useRef<HTMLDivElement | null>(null);
  const itemImageInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const itemFormRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isCompactLayout = useCompactAdminLayout();

  function getItemForm(categoryId: string) {
    return itemForms[categoryId] ?? emptyItemForm;
  }

  function updateItemForm(categoryId: string, updates: Partial<WorkItemFormState>) {
    setItemForms((current) => ({
      ...current,
      [categoryId]: {
        ...getItemForm(categoryId),
        ...updates,
      },
    }));
  }

  function resetItemForm(categoryId: string) {
    setItemForms((current) => ({
      ...current,
      [categoryId]: emptyItemForm,
    }));
    setOpenItemFormCategoryIds((current) => ({
      ...current,
      [categoryId]: false,
    }));
  }

  function resetCategoryForm() {
    setCategoryTitle("");
    setCategoryDescription("");
    setCategoryIsActive(true);
    setEditingCategoryId(null);
    setIsCategoryFormOpen(false);
  }

  function openCategoryFormForAdd() {
    if (editingCategoryId) {
      resetCategoryForm();
      return;
    }

    setIsCategoryFormOpen((current) => {
      if (!current) {
        setTimeout(() => categoryFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
      }
      return !current;
    });
  }

  function openItemForm(categoryId: string) {
    const currentForm = getItemForm(categoryId);

    if (openItemFormCategoryIds[categoryId] && !currentForm.editingItemId) {
      resetItemForm(categoryId);
      return;
    }

    updateItemForm(categoryId, emptyItemForm);
    setOpenItemFormCategoryIds((current) => ({
      ...current,
      [categoryId]: true,
    }));
    setTimeout(() => itemFormRefs.current[categoryId]?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  async function handleItemImageUpload(categoryId: string, event: ChangeEvent<HTMLInputElement>) {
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
      updateItemForm(categoryId, { image });
      setError(null);
    } catch {
      setError("Image upload failed. Please try again.");
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  function createCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!categoryTitle.trim() || !categoryDescription.trim()) {
      setError("Category title and description are required.");
      setSuccess(null);
      return;
    }

    try {
      if (editingCategoryId) {
        updateCategory(editingCategoryId, {
          title: categoryTitle.trim(),
          description: categoryDescription.trim(),
          isActive: categoryIsActive,
        });
        setSuccess("Category updated.");
      } else {
        addCategory({
          title: categoryTitle.trim(),
          description: categoryDescription.trim(),
          isActive: categoryIsActive,
          items: [],
        });
        setSuccess("Category added.");
      }
      resetCategoryForm();
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleStartEditCategory(category: (typeof work)[number]) {
    if (editingCategoryId === category.id && isCategoryFormOpen) {
      resetCategoryForm();
      return;
    }

    setEditingCategoryId(category.id);
    setCategoryTitle(category.title);
    setCategoryDescription(category.description);
    setCategoryIsActive(category.isActive);
    setIsCategoryFormOpen(true);
    setSuccess(null);
    setError(null);
    setTimeout(() => categoryFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function handleDeleteCategory(categoryId: string) {
    try {
      deleteCategory(categoryId);
      setSuccess("Category deleted.");
      setError(null);
      if (editingCategoryId === categoryId) {
        resetCategoryForm();
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function toggleCategoryStatus(categoryId: string, isActive: boolean) {
    try {
      updateCategory(categoryId, { isActive: !isActive });
      setSuccess(isActive ? "Category moved to inactive." : "Category moved to active.");
      setError(null);
      if (editingCategoryId === categoryId) {
        setCategoryIsActive(!isActive);
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function toggleItemStatus(categoryId: string, item: WorkItem) {
    try {
      updateItem(categoryId, item.id, { isActive: !item.isActive });
      setSuccess(item.isActive ? "Work item moved to inactive." : "Work item moved to active.");
      setError(null);
      if (getItemForm(categoryId).editingItemId === item.id) {
        updateItemForm(categoryId, { isActive: !item.isActive });
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleDeleteItem(categoryId: string, itemId: string) {
    try {
      deleteItem(categoryId, itemId);
      setSuccess("Work item deleted.");
      setError(null);
      if (getItemForm(categoryId).editingItemId === itemId) {
        resetItemForm(categoryId);
      }
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleStartEditItem(categoryId: string, item: WorkItem) {
    if (getItemForm(categoryId).editingItemId === item.id && openItemFormCategoryIds[categoryId]) {
      resetItemForm(categoryId);
      return;
    }

    updateItemForm(categoryId, {
      title: item.title,
      description: item.description,
      image: item.image,
      isActive: item.isActive,
      editingItemId: item.id,
    });
    setOpenItemFormCategoryIds((current) => ({
      ...current,
      [categoryId]: true,
    }));
    setSuccess(null);
    setError(null);
    setTimeout(() => itemFormRefs.current[categoryId]?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function handleSubmitItem(categoryId: string, event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const categoryForm = getItemForm(categoryId);

    if (!categoryForm.title.trim() || !categoryForm.description.trim() || !categoryForm.image.trim()) {
      setError("Work item title, description, and image are required.");
      setSuccess(null);
      return;
    }

    try {
      if (categoryForm.editingItemId) {
        updateItem(categoryId, categoryForm.editingItemId, {
          title: categoryForm.title.trim(),
          description: categoryForm.description.trim(),
          image: categoryForm.image,
          isActive: categoryForm.isActive,
        });
        setSuccess("Work item updated.");
      } else {
        addItem(categoryId, {
          title: categoryForm.title.trim(),
          description: categoryForm.description.trim(),
          image: categoryForm.image,
          isActive: categoryForm.isActive,
        });
        setSuccess("Work item added.");
      }
      setError(null);
      resetItemForm(categoryId);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Our Work"
        description="Manage categories and work items that appear on the public Our Work page."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <AdminCard className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-black text-slate-900">Work Category Actions</h2>
          <AdminButton
            type="button"
            className="w-full sm:w-auto"
            onClick={openCategoryFormForAdd}
          >
            {isCategoryFormOpen && !editingCategoryId ? "Close Form" : "Add Category"}
          </AdminButton>
        </div>

        {isCategoryFormOpen ? (
          <div ref={categoryFormRef}>
            <h3 className="text-lg font-black text-slate-900">
              {editingCategoryId ? "Edit Category" : "Add Category"}
            </h3>
            <form onSubmit={createCategory} className="mt-5 space-y-4">
              <div className="grid gap-4 lg:grid-cols-2">
                <AdminField label="Category Title">
                  <AdminInput
                    mode="text"
                    value={categoryTitle}
                    onChange={(event) => setCategoryTitle(event.target.value)}
                  />
                </AdminField>
                <AdminField label="Status">
                  <AdminSelect
                    value={categoryIsActive ? "active" : "inactive"}
                    onChange={(event) => setCategoryIsActive(event.target.value === "active")}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </AdminSelect>
                </AdminField>
              </div>
              <AdminField label="Description">
                <AdminTextarea
                  mode="text"
                  className="min-h-[5rem]"
                  value={categoryDescription}
                  onChange={(event) => setCategoryDescription(event.target.value)}
                />
              </AdminField>
              <div className="flex flex-wrap gap-3">
                <AdminButton type="submit" className="w-full sm:w-auto">
                  {editingCategoryId ? "Update Category" : "Add Category"}
                </AdminButton>
                <AdminButton
                  type="button"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  onClick={resetCategoryForm}
                >
                  Cancel
                </AdminButton>
              </div>
            </form>
          </div>
        ) : null}
      </AdminCard>

      {work.length === 0 ? (
        <AdminCard>
          <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
            No categories yet. Add your first category above.
          </p>
        </AdminCard>
      ) : null}

      <div className="space-y-6">
        {work.map((category) => {
          const categoryForm = getItemForm(category.id);

          return (
            <AdminCard key={category.id} className="space-y-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${
                        category.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {category.isActive ? "active" : "inactive"}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-600">
                      {category.items.length} items
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-black leading-tight text-slate-900">
                    {category.title}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                </div>
                {isCompactLayout ? (
                  <AdminActionMenu
                    items={[
                      {
                        label:
                          openItemFormCategoryIds[category.id] && !categoryForm.editingItemId
                            ? "Close Form"
                            : "Add Item",
                        icon: <Pencil className="h-4 w-4" />,
                        onSelect: () => openItemForm(category.id),
                      },
                      {
                        label: category.isActive ? "Set Inactive" : "Set Active",
                        icon: category.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
                        onSelect: () => toggleCategoryStatus(category.id, category.isActive),
                      },
                      {
                        label:
                          editingCategoryId === category.id && isCategoryFormOpen
                            ? "Close Edit"
                            : "Edit Category",
                        icon: <Pencil className="h-4 w-4" />,
                        onSelect: () => handleStartEditCategory(category),
                      },
                      {
                        label: "Delete Category",
                        icon: <Trash2 className="h-4 w-4" />,
                        onSelect: () => handleDeleteCategory(category.id),
                        tone: "danger",
                      },
                    ]}
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <AdminButton
                      type="button"
                      onClick={() => openItemForm(category.id)}
                      className="w-full sm:w-auto"
                    >
                      {openItemFormCategoryIds[category.id] && !categoryForm.editingItemId
                        ? "Close Form"
                        : "Add Item"}
                    </AdminButton>
                    <AdminButton
                      type="button"
                      variant={category.isActive ? "secondary" : "primary"}
                      onClick={() => toggleCategoryStatus(category.id, category.isActive)}
                      className="w-full sm:w-auto"
                    >
                      {category.isActive ? (
                        <span className="inline-flex items-center gap-2">
                          <EyeOff className="h-4 w-4" />
                          Set Inactive
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          Set Active
                        </span>
                      )}
                    </AdminButton>
                    <AdminButton
                      type="button"
                      variant="secondary"
                      onClick={() => handleStartEditCategory(category)}
                      className="w-full sm:w-auto"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Pencil className="h-4 w-4" />
                        {editingCategoryId === category.id && isCategoryFormOpen ? "Close Edit" : "Edit Category"}
                      </span>
                    </AdminButton>
                    <AdminButton
                      type="button"
                      variant="danger"
                      onClick={() => handleDeleteCategory(category.id)}
                      className="w-full sm:w-auto"
                    >
                      Delete Category
                    </AdminButton>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {category.items.length ? category.items.map((item) => (
                  <div
                    key={item.id}
                    className="admin-record-card flex flex-col gap-3 p-4 lg:flex-row lg:items-start lg:justify-between"
                  >
                    <div className="flex flex-1 flex-col gap-4 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(item.image)}
                        className="admin-image-frame relative h-28 w-full shrink-0 sm:h-20 sm:w-28"
                      >
                        <Image src={item.image} alt={item.title} fill unoptimized className="object-cover" />
                      </button>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-slate-900">{item.title}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] ${
                              item.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {item.isActive ? "active" : "inactive"}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500">{item.description}</p>
                      </div>
                    </div>
                    {isCompactLayout ? (
                      <AdminActionMenu
                        items={[
                          {
                            label: item.isActive ? "Set Inactive" : "Set Active",
                            icon: item.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
                            onSelect: () => toggleItemStatus(category.id, item),
                          },
                          {
                            label:
                              categoryForm.editingItemId === item.id &&
                              openItemFormCategoryIds[category.id]
                                ? "Close Edit"
                                : "Edit Item",
                            icon: <Pencil className="h-4 w-4" />,
                            onSelect: () => handleStartEditItem(category.id, item),
                          },
                          {
                            label: "Delete Item",
                            icon: <Trash2 className="h-4 w-4" />,
                            onSelect: () => handleDeleteItem(category.id, item.id),
                            tone: "danger",
                          },
                        ]}
                      />
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        <AdminButton
                          type="button"
                          variant={item.isActive ? "secondary" : "primary"}
                          onClick={() => toggleItemStatus(category.id, item)}
                          className="w-full sm:w-auto"
                        >
                          {item.isActive ? (
                            <span className="inline-flex items-center gap-2">
                              <EyeOff className="h-4 w-4" />
                              Set Inactive
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-2">
                              <Eye className="h-4 w-4" />
                              Set Active
                            </span>
                          )}
                        </AdminButton>
                        <AdminButton
                          type="button"
                          variant="secondary"
                          onClick={() => handleStartEditItem(category.id, item)}
                          className="w-full sm:w-auto"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Pencil className="h-4 w-4" />
                            {categoryForm.editingItemId === item.id && openItemFormCategoryIds[category.id]
                              ? "Close Edit"
                              : "Edit Item"}
                          </span>
                        </AdminButton>
                        <AdminButton
                          type="button"
                          variant="danger"
                          onClick={() => handleDeleteItem(category.id, item.id)}
                          className="w-full sm:w-auto"
                        >
                          Delete Item
                        </AdminButton>
                      </div>
                    )}
                  </div>
                )) : (
                  <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
                    No work items in this category yet.
                  </p>
                )}
              </div>

              {openItemFormCategoryIds[category.id] ? (
                <div
                  ref={(node) => {
                    itemFormRefs.current[category.id] = node;
                  }}
                >
              <form onSubmit={(event) => handleSubmitItem(category.id, event)} className="space-y-4">
                <h3 className="text-lg font-black text-slate-900">
                  {categoryForm.editingItemId ? "Edit Item" : "Add Item"}
                </h3>
                <div className="grid gap-4 lg:grid-cols-2">
                  <AdminField label="Item Title">
                    <AdminInput
                      mode="text"
                      value={categoryForm.title}
                      onChange={(event) => updateItemForm(category.id, { title: event.target.value })}
                    />
                  </AdminField>
                  <AdminField label="Item Description">
                    <AdminInput
                      mode="text"
                      value={categoryForm.description}
                      onChange={(event) => updateItemForm(category.id, { description: event.target.value })}
                    />
                  </AdminField>
                </div>

                <AdminField label="Status">
                  <AdminSelect
                    value={categoryForm.isActive ? "active" : "inactive"}
                    onChange={(event) =>
                      updateItemForm(category.id, { isActive: event.target.value === "active" })
                    }
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </AdminSelect>
                </AdminField>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Item Image</p>
                    <button
                      type="button"
                      onClick={() => itemImageInputRefs.current[category.id]?.click()}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                    >
                      <Upload className="h-4 w-4" />
                      {categoryForm.image ? "Replace Image" : "Upload Image"}
                    </button>
                  </div>

                  <input
                    ref={(input) => {
                      itemImageInputRefs.current[category.id] = input;
                    }}
                    type="file"
                    accept="image/*"
                    onChange={(event) => handleItemImageUpload(category.id, event)}
                    className="hidden"
                  />

                  {categoryForm.image ? (
                    <div className="admin-image-frame">
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(categoryForm.image)}
                        className="relative block h-40 w-full"
                      >
                        <Image src={categoryForm.image} alt="Work item upload preview" fill unoptimized className="object-cover" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateItemForm(category.id, { image: "" })}
                        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white"
                        aria-label="Remove image"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => itemImageInputRefs.current[category.id]?.click()}
                      className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
                    >
                      <Upload className="h-5 w-5 text-slate-500" />
                      <span className="mt-2 text-sm font-semibold text-slate-700">Upload work item image</span>
                      <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <AdminButton type="submit" className="w-full lg:w-auto">
                    {categoryForm.editingItemId ? "Update Item" : "Add Item"}
                  </AdminButton>
                  {categoryForm.editingItemId ? (
                    <AdminButton
                      type="button"
                      variant="secondary"
                      className="w-full lg:w-auto"
                      onClick={() => resetItemForm(category.id)}
                    >
                      Cancel Edit
                    </AdminButton>
                  ) : null}
                </div>
              </form>
                </div>
              ) : null}
            </AdminCard>
          );
        })}
      </div>

      <GalleryLightbox image={activePreviewImage} onClose={() => setActivePreviewImage(null)} />
    </div>
  );
}
