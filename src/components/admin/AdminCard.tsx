import { formatPhoneWithCountryCode, phonePattern } from "@/utils/phone";

export function AdminCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm backdrop-blur-sm transition-shadow duration-300 ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </section>
  );
}

export function AdminField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5 focus-within:text-primary transition-colors">
      <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-1">
        {label}
      </span>
      {children}
    </label>
  );
}

export function AdminInput({
  mode = "mixed",
  className,
  placeholder,
  type,
  inputMode,
  pattern,
  onInput,
  onChange,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  mode?: "text" | "number" | "phone" | "mixed";
}) {
  const resolvedType = type ?? (mode === "number" ? "text" : "text");
  const resolvedPlaceholder =
    placeholder ??
    (resolvedType === "url"
      ? "https://example.com"
      : resolvedType === "email"
      ? "name@example.com"
      : resolvedType === "date"
      ? "Select date"
      : mode === "phone"
      ? "+91 9876543210"
      : mode === "number"
      ? "Enter numbers only"
      : "Enter text");

  return (
    <input
      {...rest}
      type={resolvedType}
      placeholder={resolvedPlaceholder}
      inputMode={mode === "number" ? "numeric" : mode === "phone" ? "tel" : inputMode}
      pattern={mode === "number" ? "[0-9]*" : mode === "phone" ? phonePattern : pattern}
      maxLength={mode === "phone" ? 14 : rest.maxLength}
      onChange={(event) => {
        if (mode === "text") {
          event.currentTarget.value = event.currentTarget.value.replace(/[0-9]/g, "");
        }
        if (mode === "number") {
          event.currentTarget.value = event.currentTarget.value.replace(/[^0-9]/g, "");
        }
        if (mode === "phone") {
          event.currentTarget.value = formatPhoneWithCountryCode(event.currentTarget.value);
        }
        onChange?.(event);
      }}
      onInput={(event) => {
        if (mode === "text") {
          event.currentTarget.value = event.currentTarget.value.replace(/[0-9]/g, "");
        }
        if (mode === "number") {
          event.currentTarget.value = event.currentTarget.value.replace(/[^0-9]/g, "");
        }
        if (mode === "phone") {
          event.currentTarget.value = formatPhoneWithCountryCode(event.currentTarget.value);
        }
        onInput?.(event);
      }}
      className={`w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:opacity-50 disabled:cursor-not-allowed ${className ?? ""}`}
    />
  );
}

export function AdminTextarea(
  {
    mode = "mixed",
    className,
    placeholder,
    onInput,
    onChange,
    ...rest
  }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    mode?: "text" | "mixed";
  },
) {
  const resolvedPlaceholder = placeholder ?? "Enter details";

  return (
    <textarea
      {...rest}
      placeholder={resolvedPlaceholder}
      onInput={(event) => {
        if (mode === "text") {
          event.currentTarget.value = event.currentTarget.value.replace(/[0-9]/g, "");
        }
        onInput?.(event);
      }}
      onChange={(event) => {
        if (mode === "text") {
          event.currentTarget.value = event.currentTarget.value.replace(/[0-9]/g, "");
        }
        onChange?.(event);
      }}
      className={`min-h-[120px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:opacity-50 disabled:cursor-not-allowed resize-y ${className ?? ""}`}
    />
  );
}

export function AdminSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full appearance-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-8 text-sm text-slate-900 shadow-sm outline-none transition hover:border-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:opacity-50 disabled:cursor-not-allowed bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_12px_center] bg-[length:16px_16px] ${props.className ?? ""}`}
    />
  );
}

export function AdminButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
}) {
  const variants = {
    primary:
      "bg-primary text-white shadow-sm hover:bg-primary-dark hover:shadow-md border border-transparent",
    secondary:
      "border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50",
    danger:
      "bg-red-600 text-white shadow-sm hover:bg-red-700 hover:shadow-md border border-transparent",
    ghost:
      "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent shadow-none"
  };

  return (
    <button
      {...props}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
