import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = ({ className, ...p }: React.ComponentProps<"input">) => <input className={cn("box-input", className)} {...p} />;
export const Textarea = ({ className, ...p }: React.ComponentProps<"textarea">) => <textarea className={cn("box-input min-h-28", className)} {...p} />;
export const Select = ({ className, ...p }: React.ComponentProps<"select">) => <select className={cn("box-input", className)} {...p} />;

export function Field({ label, hint, error, id, children, className }: { label: string; hint?: string; error?: string; id: string; className?: string; children: (a11y: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-widest text-taupe">{label}</label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {error ? <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-[#a10f1c]">{error}</p>
        : hint ? <p id={`${id}-hint`} className="mt-1.5 text-xs text-taupe">{hint}</p> : null}
    </div>
  );
}
