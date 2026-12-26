import { Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { Banner } from "@/components/Banner";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { FacilityQuestions } from "@/components/FacilityQuestions";

const rows = [
  { title: "The Veranda", text: "A shaded place to sit with something cold while the afternoon passes.", image: "veranda" },
  { title: "Rooms That Breathe", text: "Patterned blocks have cooled Ghanaian homes for generations. They keep the sun out and let the breeze in.", image: "screen" },
  { title: "Dining", text: "Ask what the kitchen can prepare on your dates, from an early breakfast to an evening meal.", image: "dining", to: "/dining", cta: "View menu" },
  { title: "Events", text: "Tell the guesthouse about the wedding, meeting or birthday you are planning.", image: "event-hall", to: "/events", cta: "Plan your event" },
];
export default function Experience() {
  return (
    <>
      <PageHero image="ext-morning" eyebrow="Experience" title="More Than A Stay" />
      <section className="py-24 md:py-28"><div className="container-hotel space-y-20 md:space-y-24">
        {rows.map((r, i) => (
          <Reveal key={r.title} className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-16">
            <div className={`aspect-[4/3] overflow-hidden ${i % 2 ? "md:order-2" : ""}`}><Picture name={r.image} sizes="(min-width: 768px) 50vw, 100vw" className="h-full" /></div>
            <div>
              <h2 className="mb-4 text-3xl md:text-4xl">{r.title}</h2>
              <p className="max-w-md leading-relaxed text-taupe">{r.text}</p>
              {r.to && <Link to={r.to} className="mt-6 inline-block border-b border-charcoal/30 pb-0.5 text-xs uppercase tracking-widest transition-colors hover:border-champagne hover:text-champagne-dark">{r.cta}</Link>}
            </div>
          </Reveal>
        ))}
      </div></section>
      <FacilityQuestions />
      <Banner image="ext-night" eyebrow="Rest" title="The Light Is On For You" text="Tell us when you are coming and the guesthouse will confirm your room." to="/enquire" cta="Book Your Stay" />
    </>
  );
}
