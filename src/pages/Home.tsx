import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Hero } from "@/components/Hero";
import { StayBar } from "@/components/StayBar";
import { Picture } from "@/components/Picture";
import { RoomShowcase } from "@/components/RoomShowcase";
import { Banner } from "@/components/Banner";
import { Heading } from "@/components/Heading";
import { Reveal } from "@/components/Reveal";
import { Note } from "@/components/Note";
import { WhatsAppIcon } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { eventTypes, site } from "@/config/site";
import { directionsLink, waLink } from "@/lib/whatsapp";

const experiences = [
  { title: "The Veranda", text: "Shade, breeze and a seat.", image: "veranda", to: "/experience" },
  { title: "Dining", text: "Meals and refreshments.", image: "dining", to: "/dining" },
  { title: "Events", text: "Celebrate important moments.", image: "event-hall", to: "/events" },
];
const promises = [
  { title: "A clear price", text: "You hear the rate from the guesthouse before you set off, not at the front desk." },
  { title: "A real reply", text: "Your message goes straight to the guesthouse on WhatsApp. No call centre, no booking agent." },
  { title: "Questions welcome", text: "Parking, breakfast, a late arrival. Ask first and travel knowing the answer." },
];
const gallery = ["room-gold", "ext-morning", "detail-chair", "room-ox", "screen", "detail-bed"];
const more = "group inline-flex items-center gap-2 text-sm uppercase tracking-wide [&_svg]:size-4 [&_svg]:transition-transform [&:hover_svg]:translate-x-1";
const split = "container-hotel grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20";

export default function Home() {
  return (
    <>
      <Hero />
      <StayBar />

      <section className="py-24 md:py-32"><div className={split}>
        <Reveal>
          <p className="eyebrow mb-4">A Place To Unwind</p>
          <h2 className="section-heading mb-6">Hospitality designed around you.</h2>
          <p className="mb-4 leading-relaxed text-taupe">Aryele Gold is a guesthouse in Adjen Kotoku, the Ga West town where the road from Medie meets one of the busiest onion markets in Ghana.</p>
          <p className="mb-8 leading-relaxed text-taupe">Come for the market, for family, for a wedding on Saturday, or because Accra is too far to drive back to tonight. Leave your bags. Sit down. Rest properly.</p>
          <Note>a short description of the guesthouse in the owner's own words</Note>
          <Link to="/about" className={more}>Discover More<ArrowRight /></Link>
        </Reveal>
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden"><Picture name="detail-bed" sizes="(min-width: 768px) 46vw, 100vw" className="h-full" /></div>
          <div aria-hidden="true" className="absolute -bottom-8 -left-8 hidden h-52 w-40 border border-champagne/60 md:block" />
        </Reveal>
      </div></section>

      <section className="bg-cream py-24 md:py-32"><div className="container-hotel">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading eyebrow="Stay In Comfort">Thoughtfully designed spaces for rest and relaxation.</Heading>
          <Reveal><Button asChild variant="outlineDark" className="whitespace-nowrap"><Link to="/rooms">View All Rooms</Link></Button></Reveal>
        </div>
        <RoomShowcase />
        <Note>real room names, how many of each, and nightly rates</Note>
      </div></section>

      <section className="py-24 md:py-32"><div className="container-hotel">
        <Heading eyebrow="More Than A Stay" center className="mb-14">An experience woven into every visit.</Heading>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {experiences.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1}>
              <Link to={e.to} className="group relative block aspect-[3/4] overflow-hidden">
                <Picture name={e.image} alt="" sizes="(min-width: 768px) 60vw, 130vw" className="h-full transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal-deep/15 to-transparent" />
                <div className="absolute bottom-0 left-0 p-7"><h3 className="mb-1 text-2xl text-ivory">{e.title}</h3><p className="text-sm text-ivory/80">{e.text}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div></section>

      <Banner image="ext-night" eyebrow="Leisure" title="Make Time To Unwind" text="A calm place to slow down, whether you are between meetings or easing into a relaxed weekend." to="/experience" cta="Explore The Experience" />

      <section className="bg-charcoal-deep py-24 text-ivory md:py-32"><div className={split}>
        <Reveal className="order-2 md:order-1"><div className="aspect-[4/5] overflow-hidden"><Picture name="dining" sizes="(min-width: 768px) 80vw, 180vw" className="h-full" /></div></Reveal>
        <Reveal className="order-1 md:order-2">
          <p className="eyebrow mb-4 text-champagne">Dining</p>
          <h2 className="mb-6 text-3xl leading-[1.1] md:text-5xl md:leading-[1.1]">Good Food. Good Moments.</h2>
          <p className="mb-8 max-w-md leading-relaxed text-ivory/75">From breakfast before the road to a slow evening meal. See a sample menu, then ask the guesthouse what is cooking on your dates.</p>
          <Note>whether the guesthouse serves meals, and the real menu</Note>
          <Link to="/dining" className={`${more} text-champagne`}>View Menu<ArrowRight /></Link>
        </Reveal>
      </div></section>

      <section className="relative overflow-hidden bg-charcoal-deep py-24 md:py-32">
        <Picture name="event-hall" alt="" className="absolute inset-0 h-full" />
        <div className="absolute inset-0 bg-charcoal-deep/75" />
        <div className="container-hotel relative z-10">
          <Heading eyebrow="Celebrations" center light className="mb-12">Make Your Moment Matter</Heading>
          <Reveal className="mb-12 flex flex-wrap justify-center gap-3">{eventTypes.map((e) => <span key={e.name} className="border border-ivory/25 px-5 py-2.5 text-xs uppercase tracking-widest text-ivory/90">{e.name}</span>)}</Reveal>
          <Reveal className="flex justify-center"><Button asChild variant="outline"><Link to="/events">Plan Your Event</Link></Button></Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32"><div className="container-hotel">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading eyebrow="Gallery">A glimpse into the experience.</Heading>
          <Reveal><Button asChild variant="outlineDark" className="whitespace-nowrap"><Link to="/gallery">View Full Gallery</Link></Button></Reveal>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => <Reveal key={g} className={i === 0 ? "col-span-2 row-span-2 aspect-square" : i === 5 ? "col-span-2 aspect-[2/1] md:hidden" : "aspect-square"}><Picture name={g} sizes={i === 0 ? "(min-width: 768px) 75vw, 150vw" : "(min-width: 768px) 36vw, 75vw"} className="h-full" /></Reveal>)}
        </div>
      </div></section>

      <section className="bg-cream py-24 md:py-32"><div className="container-hotel">
        <Heading eyebrow="Our Promise" center className="mb-14">What You Can Expect</Heading>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {promises.map((p, i) => <Reveal key={p.title} delay={i * 0.1}><div className="h-full border border-charcoal/5 bg-ivory p-8"><h3 className="mb-4 text-xl text-champagne-dark">{p.title}</h3><p className="text-sm leading-relaxed text-charcoal/80">{p.text}</p></div></Reveal>)}
        </div>
        <Note>real guest reviews, with permission to publish them. This section can then become guest feedback</Note>
      </div></section>

      <section className="py-24 md:py-32"><div className="container-hotel">
        <Heading eyebrow="Location" className="mb-14">Find us in Adjen Kotoku.</Heading>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { href: directionsLink, image: "ext-morning", icon: <MapPin />, small: `${site.location.town}, Ghana`, title: "Get Directions" },
            { href: waLink(), image: "corridor", icon: <WhatsAppIcon />, small: site.phoneDisplay, title: "Chat With The Guesthouse" },
          ].map((c) => (
            <Reveal key={c.title}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                <Picture name={c.image} alt="" sizes="(min-width: 768px) 48vw, 100vw" className="h-full transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                  <div><p className="mb-2 flex items-center gap-1.5 text-xs uppercase tracking-widest text-champagne [&_svg]:size-3.5">{c.icon}{c.small}</p><h3 className="text-xl text-ivory md:text-2xl">{c.title}</h3></div>
                  <ArrowUpRight className="size-6 shrink-0 text-ivory/80 transition-colors group-hover:text-champagne" strokeWidth={1.5} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div></section>
    </>
  );
}
