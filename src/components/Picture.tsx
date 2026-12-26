import { pictures, src, srcSet } from "@/config/images";
import { cn } from "@/lib/utils";
type Props = { name: string; sizes?: string; className?: string; eager?: boolean; alt?: string };
export function Picture({ name, sizes = "100vw", className, eager, alt }: Props) {
  const p = pictures[name];
  return (
    <img src={src(name)} srcSet={srcSet(name)} sizes={sizes} width={p.width} height={p.height} alt={alt ?? p.alt}
      loading={eager ? "eager" : "lazy"} decoding="async" className={cn("block h-auto w-full object-cover", className)} />
  );
}
