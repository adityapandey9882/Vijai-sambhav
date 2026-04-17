"use client";

import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ExpertsManager from "@/components/admin/ExpertsManager";

export default function AdminExpertsPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Experts"
        description="Add, edit, hide, or remove expert profiles that appear on the public website."
      />
      <ExpertsManager />
    </div>
  );
}
