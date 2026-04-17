"use client";

import Image from "next/image";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { Eye, EyeOff, GripVertical, Pencil, Trash2, Upload } from "lucide-react";
import { useTeam } from "@/hooks/useTeam";
import { Reorder } from "framer-motion";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminTextarea,
} from "@/components/admin/AdminCard";
import AdminActionMenu from "@/components/admin/AdminActionMenu";
import AdminNotice from "@/components/admin/AdminNotice";
import { useCompactAdminLayout } from "@/hooks/useCompactAdminLayout";
import { fileToDataUrl, isImageFile } from "@/utils/imageUpload";
import { getStorageErrorMessage } from "@/utils/localStorage";
import type { TeamMember } from "@/types/cms";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useLongPressActivation } from "@/hooks/useLongPressActivation";

const emptyExpert: Omit<TeamMember, "id"> = {
  name: "",
  role: "",
  bio: "",
  image: "",
  isActive: true,
};

export default function ExpertsManager() {
  const { team, setTeam, addMember, updateMember, deleteMember } = useTeam();
  const [expertForm, setExpertForm] = useState<Omit<TeamMember, "id">>(emptyExpert);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const expertImageInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  const activeCount = team.filter((member) => member.isActive).length;
  const isCompactLayout = useCompactAdminLayout();
  const {
    activeId: armedMemberId,
    setActiveId: setArmedMemberId,
    bind: bindLongPress,
  } = useLongPressActivation({
    enabled: isCompactLayout,
    durationMs: 3000,
  });
  useLockBodyScroll(Boolean(activePreviewImage));

  async function handleExpertImageUpload(event: ChangeEvent<HTMLInputElement>) {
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
      setExpertForm((current) => ({ ...current, image }));
      setError(null);
    } catch {
      setError("Image upload failed. Please try again.");
      setSuccess(null);
    } finally {
      event.target.value = "";
    }
  }

  function resetExpertForm() {
    setEditingId(null);
    setExpertForm(emptyExpert);
    setIsFormOpen(false);
  }

  function saveExpert(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!expertForm.name.trim() || !expertForm.role.trim() || !expertForm.bio.trim() || !expertForm.image.trim()) {
      setError("All expert fields are required.");
      setSuccess(null);
      return;
    }

    try {
      if (editingId) {
        updateMember(editingId, expertForm);
        setSuccess("Expert updated.");
      } else {
        addMember(expertForm);
        setSuccess("Expert created.");
      }

      resetExpertForm();
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function toggleMemberActive(member: TeamMember) {
    try {
      updateMember(member.id, { isActive: !member.isActive });
      setSuccess(member.isActive ? "Expert hidden from site." : "Expert made visible.");
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleStartEditMember(member: TeamMember) {
    if (editingId === member.id && isFormOpen) {
      resetExpertForm();
      return;
    }

    setEditingId(member.id);
    setIsFormOpen(true);
    setExpertForm({
      name: member.name,
      role: member.role,
      bio: member.bio,
      image: member.image,
      isActive: member.isActive,
    });
    setError(null);
    setSuccess(null);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  }

  function handleDeleteMember(memberId: string) {
    try {
      deleteMember(memberId);
      if (editingId === memberId) {
        resetExpertForm();
      }
      setSuccess("Expert deleted.");
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  return (
    <div id="experts" className="space-y-6">
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <AdminCard className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">Meet Our Experts</h2>
              <p className="mt-2 text-sm text-slate-500">
                Add, edit, hide, or remove expert profiles that appear on the public website.
              </p>
            </div>
            <AdminButton 
              type="button" 
              onClick={() => {
                if (editingId) {
                  resetExpertForm();
                }
                setIsFormOpen((current) => {
                  if (!current) {
                    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
                  }
                  return !current;
                });
              }}
            >
              {isFormOpen && !editingId ? "Close Form" : "Add Expert"}
            </AdminButton>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="admin-chip border-primary/15 text-primary">
              Active {activeCount}
            </span>
            <span className="admin-chip border-slate-200 text-slate-600">
              Inactive {team.length - activeCount}
            </span>
          </div>
        </div>

        <Reorder.Group axis="y" values={team} onReorder={setTeam} className="space-y-4">
          {team.length ? (
            team.map((member) => (
              <Reorder.Item
                key={member.id}
                value={member}
                dragListener={!isCompactLayout || armedMemberId === member.id}
                onDragEnd={() => setArmedMemberId(null)}
                {...bindLongPress(member.id)}
                className={`admin-record-card p-4 relative group bg-white shadow-sm hover:shadow-md transition-shadow ${
                  !isCompactLayout ? "cursor-grab active:cursor-grabbing" : ""
                } ${isCompactLayout && armedMemberId === member.id ? "ring-2 ring-primary/20" : ""}`}
              >
                <div className={`flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4 ${isCompactLayout ? "" : "pl-8 sm:pl-10"}`}>
                  {!isCompactLayout ? (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary transition-colors cursor-grab active:cursor-grabbing">
                      <GripVertical className="h-5 w-5" />
                    </div>
                  ) : null}
                  
                  <div className={`min-w-0 flex-1 ${isCompactLayout ? "space-y-3" : "flex gap-3"}`}>
                    <div className={`min-w-0 ${isCompactLayout ? "flex items-start gap-3" : ""}`}>
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(member.image)}
                        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm transition-transform hover:scale-105 hover:shadow-md"
                      >
                        <Image src={member.image} alt={member.name} fill unoptimized className="object-cover" />
                      </button>
                      <div className={`min-w-0 flex-1 ${isCompactLayout ? "w-full" : ""}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-base font-bold leading-snug text-slate-900">{member.name}</p>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.18em] ${
                                member.isActive
                                  ? "bg-emerald-500/10 text-emerald-700"
                                  : "bg-slate-500/10 text-slate-500"
                              }`}
                            >
                              {member.isActive ? "Active" : "Inactive"}
                            </span>
                          </div>
                          {!isCompactLayout ? (
                            <>
                              <p className="text-sm text-primary">{member.role}</p>
                              <p className="mt-2 text-sm text-slate-500">{member.bio}</p>
                            </>
                          ) : null}
                        </div>
                        {isCompactLayout ? (
                          <AdminActionMenu
                            items={[
                              {
                                label: member.isActive ? "Set Inactive" : "Set Active",
                                icon: member.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
                                onSelect: () => toggleMemberActive(member),
                              },
                              {
                                label: editingId === member.id && isFormOpen ? "Close Edit" : "Edit",
                                icon: <Pencil className="h-4 w-4" />,
                                onSelect: () => handleStartEditMember(member),
                              },
                              {
                                label: "Delete",
                                icon: <Trash2 className="h-4 w-4" />,
                                onSelect: () => handleDeleteMember(member.id),
                                tone: "danger",
                              },
                            ]}
                          />
                        ) : null}
                      </div>
                    </div>
                    </div>
                    {isCompactLayout ? (
                      <div className="w-full space-y-1">
                        <p className="text-sm font-medium leading-5 text-primary break-words">
                          {member.role}
                        </p>
                        <p className="text-sm leading-6 text-slate-500">
                          {member.bio}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  {!isCompactLayout ? (
                    <div className="flex flex-wrap gap-2 relative z-10" onPointerDownCapture={(e) => e.stopPropagation()}>
                      <AdminButton
                        type="button"
                        variant={member.isActive ? "secondary" : "primary"}
                        className="w-full sm:w-auto"
                        onClick={() => toggleMemberActive(member)}
                      >
                        {member.isActive ? (
                          <>
                            <EyeOff className="h-4 w-4 inline mr-1" />
                            Set Inactive
                          </>
                        ) : (
                          <>
                            <Eye className="h-4 w-4 inline mr-1" />
                            Set Active
                          </>
                        )}
                      </AdminButton>
                      <AdminButton
                        type="button"
                        variant="secondary"
                        className="w-full sm:w-auto"
                        onClick={() => handleStartEditMember(member)}
                      >
                        {editingId === member.id && isFormOpen ? "Close Edit" : "Edit"}
                      </AdminButton>
                      <AdminButton
                        type="button"
                        variant="danger"
                        className="w-full sm:w-auto"
                        onClick={() => handleDeleteMember(member.id)}
                      >
                        <Trash2 className="h-4 w-4 inline mr-1" />
                        Delete
                      </AdminButton>
                    </div>
                  ) : null}
                </div>
              </Reorder.Item>
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
              No experts available yet.
            </p>
          )}
        </Reorder.Group>
      </AdminCard>

      {isFormOpen && (
        <div ref={formRef}>
          <AdminCard>
            <h2 className="text-xl font-black text-slate-900">
              {editingId ? "Edit Expert" : "Add Expert"}
            </h2>
            <form onSubmit={saveExpert} className="mt-5 space-y-4">
              <div className="grid gap-4 lg:grid-cols-2">
                <AdminField label="Name">
                  <AdminInput
                    mode="text"
                    value={expertForm.name}
                    onChange={(event) =>
                      setExpertForm({ ...expertForm, name: event.target.value })
                    }
                  />
                </AdminField>
                <AdminField label="Role">
                  <AdminInput
                    mode="text"
                    value={expertForm.role}
                    onChange={(event) =>
                      setExpertForm({ ...expertForm, role: event.target.value })
                    }
                  />
                </AdminField>
              </div>

              <AdminField label="Visibility">
                <label className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3.5 text-sm text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_8px_24px_rgba(15,23,42,0.04)]">
                  <input
                    type="checkbox"
                    checked={expertForm.isActive}
                    onChange={(event) =>
                      setExpertForm({ ...expertForm, isActive: event.target.checked })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/20"
                  />
                  <span>
                    <span className="block font-bold text-slate-900">Show on public site</span>
                    <span className="mt-1 block text-sm text-slate-500">
                      Uncheck to keep this profile hidden from the public experts section.
                    </span>
                  </span>
                </label>
              </AdminField>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                    Expert Image
                  </p>
                  <button
                    type="button"
                    onClick={() => expertImageInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-primary hover:text-primary"
                  >
                    <Upload className="h-4 w-4" />
                    {expertForm.image ? "Replace Image" : "Upload Image"}
                  </button>
                </div>

                <input
                  ref={expertImageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleExpertImageUpload}
                  className="hidden"
                />

                {expertForm.image ? (
                  <div className="admin-image-frame">
                    <button
                      type="button"
                      onClick={() => setActivePreviewImage(expertForm.image)}
                      className="relative block h-40 w-full"
                    >
                      <Image src={expertForm.image} alt="Expert upload preview" fill unoptimized className="object-cover" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpertForm((current) => ({ ...current, image: "" }))}
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white"
                      aria-label="Remove image"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => expertImageInputRef.current?.click()}
                    className="admin-upload-zone flex w-full flex-col items-center justify-center px-4 py-5 text-center"
                  >
                    <Upload className="h-5 w-5 text-slate-500" />
                    <span className="mt-2 text-sm font-semibold text-slate-700">Upload expert image</span>
                    <span className="text-xs text-slate-500">JPG, PNG, WEBP supported</span>
                  </button>
                )}
              </div>

              <AdminField label="Bio">
                <AdminTextarea
                  mode="text"
                  value={expertForm.bio}
                  onChange={(event) =>
                    setExpertForm({ ...expertForm, bio: event.target.value })
                  }
                />
              </AdminField>

              <div className="flex flex-wrap gap-3">
                <AdminButton type="submit" className="w-full sm:w-auto">
                  {editingId ? "Update" : "Create"}
                </AdminButton>
                <AdminButton
                  type="button"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  onClick={resetExpertForm}
                >
                  Cancel
                </AdminButton>
              </div>
            </form>
          </AdminCard>
        </div>
      )}

      <AdminCard className="space-y-4">
        <h3 className="text-lg font-black text-slate-900">Public Visibility</h3>
        <p className="text-sm leading-relaxed text-slate-600">
          Active experts appear on the homepage section. Inactive profiles stay in admin only and can be re-enabled anytime.
        </p>
      </AdminCard>

      {activePreviewImage ? (
        <button
          type="button"
          onClick={() => setActivePreviewImage(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <span className="sr-only">Close preview</span>
          <span className="relative block h-[80vh] w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl">
            <Image src={activePreviewImage} alt="Expert preview" fill unoptimized className="object-contain" />
          </span>
        </button>
      ) : null}
    </div>
  );
}
