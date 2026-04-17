import { Construction, LayoutDashboard } from "lucide-react";
import LinkNext from "next/link";

export default function AdminPlaceholder({ title }: { title: string }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-slate-200/60 bg-white p-6 text-center shadow-sm sm:min-h-[500px] sm:rounded-xl sm:p-8">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-xl bg-primary/10 sm:mb-8 sm:h-24 sm:w-24 shadow-inner border border-primary/5">
        <Construction className="h-10 w-10 text-primary sm:h-12 sm:w-12" />
      </div>
      <h1 className="mb-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl text-balance">
        {title} <span className="text-secondary italic font-black">In Progress</span>
      </h1>
      <p className="mx-auto mb-8 max-w-lg text-base leading-relaxed text-slate-500 sm:mb-10 sm:text-lg text-balance">
        We&apos;re currently building the {title.toLowerCase()} module to help you manage Vijai Sambhav Foundation&apos;s operations more efficiently. Stay tuned!
      </p>
      <LinkNext 
        href="/admin" 
        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-slate-800 sm:px-8 sm:py-3.5 sm:text-base hover:shadow-lg hover:-translate-y-0.5"
      >
        <LayoutDashboard className="w-5 h-5" />
        Return to Dashboard
      </LinkNext>
    </div>
  );
}
