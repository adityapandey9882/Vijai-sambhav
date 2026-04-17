"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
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
import { useContactContent } from "@/hooks/useCmsContent";
import type { ContactSubmission } from "@/types/cms";
import { getStorageErrorMessage } from "@/utils/localStorage";
import { isPhoneWithTenDigits } from "@/utils/phone";

const emptySubmissionForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  reason: "General Inquiry",
  message: "",
};

function formatSubmissionDateTime(value: string) {
  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
}

function sortByLatest(firstItem: ContactSubmission, secondItem: ContactSubmission) {
  const firstTime = new Date(firstItem.createdAt).getTime();
  const secondTime = new Date(secondItem.createdAt).getTime();
  return secondTime - firstTime;
}

export default function AdminContactPage() {
  const { contact, setContact, submissions, updateSubmission, deleteSubmission } = useContactContent();
  const [editingSubmissionId, setEditingSubmissionId] = useState<string | null>(null);
  const [submissionForm, setSubmissionForm] = useState(emptySubmissionForm);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sortedSubmissions = useMemo(
    () => [...submissions].sort(sortByLatest),
    [submissions],
  );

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

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!contact.address.trim() || !contact.phone.trim() || !contact.email.trim() || !contact.mapIframe.trim()) {
      setError("Address, phone, email, and map iframe are required.");
      setSuccess(null);
      return;
    }

    if (!isPhoneWithTenDigits(contact.phone)) {
      setError("Phone number must include +91 and exactly 10 digits.");
      setSuccess(null);
      return;
    }

    try {
      setContact({ ...contact });
      setSuccess("Contact details updated.");
      setError(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function startSubmissionEdit(submission: ContactSubmission) {
    setEditingSubmissionId(submission.id);
    setSubmissionForm({
      firstName: submission.firstName,
      lastName: submission.lastName,
      email: submission.email,
      phone: submission.phone,
      reason: submission.reason,
      message: submission.message,
    });
    setOpenMenuId(null);
    setSuccess(null);
    setError(null);
  }

  function cancelSubmissionEdit() {
    setEditingSubmissionId(null);
    setSubmissionForm(emptySubmissionForm);
  }

  function handleSubmissionUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingSubmissionId) {
      return;
    }

    if (
      !submissionForm.firstName.trim() ||
      !submissionForm.lastName.trim() ||
      !submissionForm.email.trim() ||
      !submissionForm.message.trim()
    ) {
      setError("First name, last name, email, and message are required.");
      setSuccess(null);
      return;
    }

    if (submissionForm.phone && !isPhoneWithTenDigits(submissionForm.phone)) {
      setError("Phone number must include +91 and exactly 10 digits.");
      setSuccess(null);
      return;
    }

    try {
      updateSubmission(editingSubmissionId, {
        firstName: submissionForm.firstName.trim(),
        lastName: submissionForm.lastName.trim(),
        email: submissionForm.email.trim(),
        phone: submissionForm.phone.trim(),
        reason: submissionForm.reason,
        message: submissionForm.message.trim(),
      });
      setSuccess("Submission updated.");
      setError(null);
      cancelSubmissionEdit();
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  function handleDeleteSubmission(id: string) {
    try {
      deleteSubmission(id);
      setSuccess("Submission deleted.");
      setError(null);
      if (editingSubmissionId === id) {
        cancelSubmissionEdit();
      }
      setOpenMenuId(null);
    } catch (storageError) {
      setError(getStorageErrorMessage(storageError));
      setSuccess(null);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Contact"
        description="Manage contact details and submissions. Edit form opens only when you click Edit Submission."
      />
      <AdminNotice message={success} tone="success" />
      <AdminNotice message={error} tone="error" />

      <div className="space-y-6">
        <AdminCard>
          <h2 className="text-xl font-black text-slate-900">Contact Page Details</h2>
          <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
            <AdminField label="Address">
              <AdminTextarea
                mode="text"
                value={contact.address}
                onChange={(event) => setContact({ ...contact, address: event.target.value })}
              />
            </AdminField>
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Phone">
                <AdminInput
                  mode="phone"
                  value={contact.phone}
                  onChange={(event) => setContact({ ...contact, phone: event.target.value })}
                />
              </AdminField>
              <AdminField label="Email">
                <AdminInput
                  type="email"
                  value={contact.email}
                  onChange={(event) => setContact({ ...contact, email: event.target.value })}
                />
              </AdminField>
            </div>
            <AdminField label="Office Hours">
              <AdminInput
                mode="text"
                value={contact.officeHours}
                onChange={(event) => setContact({ ...contact, officeHours: event.target.value })}
              />
            </AdminField>
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Bank Name">
                <AdminInput
                  mode="text"
                  value={contact.bankName}
                  onChange={(event) => setContact({ ...contact, bankName: event.target.value })}
                />
              </AdminField>
              <AdminField label="Account Name">
                <AdminInput
                  mode="text"
                  value={contact.accountName}
                  onChange={(event) => setContact({ ...contact, accountName: event.target.value })}
                />
              </AdminField>
              <AdminField label="Account Number">
                <AdminInput
                  mode="number"
                  value={contact.accountNumber}
                  onChange={(event) => setContact({ ...contact, accountNumber: event.target.value })}
                />
              </AdminField>
              <AdminField label="IFSC">
                <AdminInput
                  value={contact.ifsc}
                  onChange={(event) => setContact({ ...contact, ifsc: event.target.value })}
                />
              </AdminField>
              <AdminField label="Branch">
                <AdminInput
                  mode="text"
                  value={contact.branch}
                  onChange={(event) => setContact({ ...contact, branch: event.target.value })}
                />
              </AdminField>
            </div>
            <AdminField label="Map Iframe URL">
              <AdminTextarea
                mode="mixed"
                placeholder="https://maps.google.com/..."
                value={contact.mapIframe}
                onChange={(event) => setContact({ ...contact, mapIframe: event.target.value })}
              />
            </AdminField>
            <AdminButton type="submit" className="w-full sm:w-auto">
              Save Contact Details
            </AdminButton>
          </form>
        </AdminCard>

        {editingSubmissionId ? (
          <AdminCard>
            <h2 className="text-xl font-black text-slate-900">Edit Submission</h2>
            <form onSubmit={handleSubmissionUpdate} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <AdminField label="First Name">
                  <AdminInput
                    mode="text"
                    value={submissionForm.firstName}
                    onChange={(event) =>
                      setSubmissionForm((current) => ({ ...current, firstName: event.target.value }))
                    }
                  />
                </AdminField>
                <AdminField label="Last Name">
                  <AdminInput
                    mode="text"
                    value={submissionForm.lastName}
                    onChange={(event) =>
                      setSubmissionForm((current) => ({ ...current, lastName: event.target.value }))
                    }
                  />
                </AdminField>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <AdminField label="Email">
                  <AdminInput
                    type="email"
                    value={submissionForm.email}
                    onChange={(event) =>
                      setSubmissionForm((current) => ({ ...current, email: event.target.value }))
                    }
                  />
                </AdminField>
                <AdminField label="Phone">
                  <AdminInput
                    mode="phone"
                    value={submissionForm.phone}
                    onChange={(event) =>
                      setSubmissionForm((current) => ({ ...current, phone: event.target.value }))
                    }
                  />
                </AdminField>
              </div>
              <AdminField label="Reason">
                <AdminSelect
                  value={submissionForm.reason}
                  onChange={(event) =>
                    setSubmissionForm((current) => ({ ...current, reason: event.target.value }))
                  }
                >
                  <option>General Inquiry</option>
                  <option>Volunteering</option>
                  <option>Donation</option>
                  <option>Partnership / CSR</option>
                  <option>Media & Press</option>
                </AdminSelect>
              </AdminField>
              <AdminField label="Message">
                <AdminTextarea
                  mode="text"
                  value={submissionForm.message}
                  onChange={(event) =>
                    setSubmissionForm((current) => ({ ...current, message: event.target.value }))
                  }
                />
              </AdminField>
              <div className="flex flex-wrap gap-3">
                <AdminButton type="submit" className="w-full sm:w-auto">
                  Update Submission
                </AdminButton>
                <AdminButton
                  type="button"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  onClick={cancelSubmissionEdit}
                >
                  Cancel Edit
                </AdminButton>
              </div>
            </form>
          </AdminCard>
        ) : null}

        <AdminCard>
          <h2 className="text-xl font-black text-slate-900">Contact Form Submissions</h2>
          <div className="mt-5 space-y-4">
            {sortedSubmissions.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
                No submissions yet.
              </p>
            ) : (
              sortedSubmissions.map((submission) => (
                <article key={submission.id} className="admin-record-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-slate-900">
                        {submission.firstName} {submission.lastName}
                      </p>
                      <p className="break-all text-sm text-slate-500">
                        {submission.email} / {submission.phone || "No phone"}
                      </p>
                    </div>

                    <div data-admin-menu-root="true" className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((current) => (current === submission.id ? null : submission.id))
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-primary hover:text-primary"
                        aria-label="More options"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>

                      {openMenuId === submission.id ? (
                        <div className="admin-popover-surface absolute right-0 top-11 z-20 w-44">
                          <button
                            type="button"
                            onClick={() => startSubmissionEdit(submission)}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            <Pencil className="h-4 w-4" />
                            Edit Submission
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSubmission(submission.id)}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-700">{submission.message}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                      {submission.reason}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                      {formatSubmissionDateTime(submission.createdAt)}
                    </span>
                  </div>
                </article>
              ))
            )}
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
