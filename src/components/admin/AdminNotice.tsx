import { AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AdminNotice({
  message,
  tone,
}: {
  message: string | null;
  tone: "success" | "error";
}) {
  if (!message) {
    return null;
  }

  const Icon = tone === "success" ? CheckCircle2 : AlertTriangle;

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium shadow-[0_16px_38px_rgba(15,23,42,0.06)] backdrop-blur ${
        tone === "success"
          ? "border-emerald-200/80 bg-emerald-50/90 text-emerald-700"
          : "border-red-200/80 bg-red-50/90 text-red-700"
      }`}
    >
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <span className="leading-relaxed">{message}</span>
    </div>
  );
}
