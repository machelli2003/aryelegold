import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryOrder, pictures, src, type GalleryCategory } from "@/config/images";
import { Picture } from "@/components/Picture";
import { Note } from "@/components/Note";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PageHero } from "@/components/PageHero";
import { Heading } from "@/components/Heading";
import { FilterTabs } from "@/components/FilterTabs";

const filters: ("All" | GalleryCategory)[] = ["All", "Exterior", "Rooms", "Interiors", "Property", "Dining", "Events"];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef(0);
  const items = galleryOrder.filter((k) => filter === "All" || pictures[k].category === filter);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);
  useEffect(() => {
    if (open === null) return;
    const f = (e: KeyboardEvent) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f);
  }, [open, step]);
  const current = open !== null ? items[open] : null;
  return (
    <>
      <PageHero image="room-sky" eyebrow="Gallery" title="A Glimpse Into Aryele Gold" />
      <section className="py-24 md:py-28"><div className="container-hotel">
        <Heading className="mb-10">Explore the guesthouse.</Heading>
        <FilterTabs items={filters} value={filter} onChange={setFilter} label="Filter pictures" />
        <ul className="columns-2 gap-3 md:columns-3">
          {items.map((k, i) => (
            <li key={k} className="mb-3 break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden " aria-label={`Open picture: ${pictures[k].alt}`}>
                <Picture name={k} alt="" sizes="(min-width: 768px) 32vw, 48vw" className="transition-transform duration-500 hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-xs text-taupe">Exterior and room pictures are 3D illustrations. Dining and event pictures are stock photos. Photographs of the guesthouse will take their place.</p>
        <Note>photographs of the building, each room, the bathrooms and the compound</Note>
      </div></section>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="items-center justify-center p-3 text-ivory sm:p-8">
          <DialogTitle className="sr-only">Picture viewer</DialogTitle>
          {current && (
            <>
              <div className="flex min-h-0 w-full flex-1 items-center justify-center" onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 45) step(d < 0 ? 1 : -1); }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img key={current} src={src(current)} alt={pictures[current].alt} className="max-h-full max-w-full object-contain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} />
                </AnimatePresence>
              </div>
              <div className="flex w-full max-w-5xl items-center justify-between gap-4 pt-4">
                <DialogDescription className="text-sm">{pictures[current].alt}. {{ illustration: "3D illustration.", stock: "Stock photo.", photo: "" }[pictures[current].kind]}</DialogDescription>
                <div className="flex shrink-0 gap-1">
                  <button type="button" className="grid size-12 place-items-center hover:bg-champagne hover:text-charcoal" onClick={() => step(-1)} aria-label="Previous picture"><ChevronLeft /></button>
                  <button type="button" className="grid size-12 place-items-center hover:bg-champagne hover:text-charcoal" onClick={() => step(1)} aria-label="Next picture"><ChevronRight /></button>
                  <DialogClose className="grid size-12 place-items-center hover:bg-champagne hover:text-charcoal" aria-label="Close"><X /></DialogClose>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
