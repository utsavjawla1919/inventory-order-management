import React from "react";

export default function Spinner({ size = "md", label = "Loading" }) {
  const dimensions = { sm: "h-4 w-4 border-2", md: "h-6 w-6 border-2", lg: "h-10 w-10 border-[3px]" };
  return (
    <div className="flex items-center justify-center gap-2 py-8" role="status" aria-live="polite">
      <span
        className={`${dimensions[size]} animate-spin rounded-full border-primary border-t-transparent`}
      />
      <span className="text-sm text-ink/60">{label}…</span>
    </div>
  );
}
