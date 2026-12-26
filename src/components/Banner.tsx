import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Picture } from "./Picture";
import { Button } from "./ui/button";
/** Full-width picture that drifts slowly as the page scrolls. */
export function Banner({ image, eyebrow, title, text, to, cta }: { image: string; eyebrow: string; title: string; text: string; to: string; cta: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative h-[70vh] min-h-[480px] overflow-hidden">
      <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y }}><Picture name={image} alt="" className="h-full" /></motion.div>
      <div className="absolute inset-0 bg-charcoal-deep/50" />
      <div className="container-hotel relative z-10 flex h-full flex-col items-center justify-center text-center">
        <p className="eyebrow mb-4 text-champagne">{eyebrow}</p>
        <h2 className="mb-5 max-w-2xl text-4xl leading-tight text-ivory md:text-6xl md:leading-tight">{title}</h2>
        <p className="mb-8 max-w-lg text-ivory/85">{text}</p>
        <Button asChild variant="outline"><Link to={to}>{cta}</Link></Button>
      </div>
    </section>
  );
}
