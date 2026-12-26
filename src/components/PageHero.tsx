import { Picture } from "./Picture";
export function PageHero({ image, eyebrow, title }: { image: string; eyebrow: string; title: string }) {
  return (
    <section className="relative h-[52vh] min-h-[380px] w-full overflow-hidden">
      <Picture name={image} alt="" eager className="absolute inset-0 h-full" />
      <div className="absolute inset-0 bg-charcoal-deep/55" />
      <div className="container-hotel relative z-10 flex h-full flex-col items-start justify-end pb-16">
        <p className="eyebrow mb-4 text-champagne">{eyebrow}</p>
        <h1 className="text-4xl text-ivory md:text-6xl">{title}</h1>
      </div>
    </section>
  );
}
