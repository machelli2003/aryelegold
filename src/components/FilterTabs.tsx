import { cn } from "@/lib/utils";
export function FilterTabs<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="mb-10 flex flex-wrap gap-2">
      {items.map((f) => (
        <button key={f} type="button" aria-pressed={value === f} onClick={() => onChange(f)}
          className={cn("min-h-10 border px-4 py-2 text-xs uppercase tracking-widest transition-colors", value === f ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/20 text-charcoal/75 hover:border-champagne hover:text-champagne-dark")}>{f}</button>
      ))}
    </div>
  );
}
