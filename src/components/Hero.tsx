import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { src, srcSet } from "@/config/images";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;
export function Hero() {
  return (
    <section className="relative h-[92svh] min-h-[640px] w-full overflow-hidden bg-charcoal-deep md:h-svh">
      <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 8, ease: "easeOut" }}>
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={src("ext-golden-tall")} />
          <img src={src("ext-golden")} srcSet={srcSet("ext-golden")} sizes="100vw" alt="" fetchPriority="high" className="size-full object-cover" />
        </picture>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal-deep/20 to-charcoal-deep/50" />
      <div className="absolute inset-0 bg-charcoal-deep/25" />
      <div className="container-hotel relative z-10 flex h-full flex-col items-center justify-center pb-24 text-center">
        <motion.p className="eyebrow mb-4 text-champagne" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>{site.location.town}, {site.location.country}</motion.p>
        <h1 className="overflow-hidden px-[0.1em] pb-[0.12em] font-hero text-[clamp(4rem,11vw,10rem)] font-medium italic leading-none text-ivory">
          <span className="sr-only">{site.name}. </span>
          <motion.span className="block" initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }}>Golden Rest.</motion.span>
        </h1>
        <motion.div className="mt-8" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }}>
          <Button asChild variant="gold"><Link to="/rooms">Book Your Stay</Link></Button>
        </motion.div>
      </div>
      <ChevronDown aria-hidden="true" className="bob absolute bottom-24 left-1/2 z-10 size-6 -translate-x-1/2 text-ivory/70 max-md:hidden" strokeWidth={1.4} />
    </section>
  );
}
