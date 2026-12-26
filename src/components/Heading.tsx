import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
export function Heading({ eyebrow, children, center, light, className }: { eyebrow?: string; children: ReactNode; center?: boolean; light?: boolean; className?: string }) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-4", light && "text-champagne")}>{eyebrow}</p>}
      <h2 className={cn("section-heading", light && "text-ivory")}>{children}</h2>
    </Reveal>
  );
}
