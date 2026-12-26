import { PageHero } from "@/components/PageHero";
import { Heading } from "@/components/Heading";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { Note } from "@/components/Note";

const principles = [
  { title: "Comfort", text: "Spaces made for real rest, from the bed to the veranda." },
  { title: "Hospitality", text: "You deal with the guesthouse directly, from first question to checkout." },
  { title: "Honesty", text: "You know the room and the price before you set off." },
];
const why = ["Near Amasaman, off the Accra to Nsawam highway", "Close to Adjen Kotoku market", "Direct contact on WhatsApp", "Rate confirmed before you travel", "Rooms for one, two or sharing", "Questions answered before you arrive"];
export default function About() {
  return (
    <>
      <PageHero image="ext-golden" eyebrow="About Us" title="Welcome to Aryele Gold" />
      <section className="py-24 md:py-28">
        <div className="container-hotel mb-24 grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">Our Story</p>
            <h2 className="section-heading mb-6">Built around comfort and hospitality.</h2>
            <p className="mb-4 leading-relaxed text-taupe">Adjen Kotoku sits in Ga West, near Amasaman, off the highway between Accra and Nsawam. Traders come to its market from across the country. Families come home to it.</p>
            <p className="leading-relaxed text-taupe">Aryele Gold gives them somewhere to stop: a clean bed, some shade and a proper night's rest.</p>
            <Note>the story of the guesthouse, who runs it and when it opened. Nothing has been written here until the owner supplies it</Note>
          </Reveal>
          <Reveal><div className="aspect-[4/5] overflow-hidden"><Picture name="corridor" sizes="(min-width: 768px) 46vw, 100vw" className="h-full" /></div></Reveal>
        </div>
        <div className="container-hotel mb-24">
          <Heading eyebrow="Our Philosophy" center className="mb-14">Three principles guide us.</Heading>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 text-center md:grid-cols-3 md:gap-8">
            {principles.map((p, i) => <Reveal key={p.title} delay={i * 0.1}><p aria-hidden="true" className="mb-3 font-display text-3xl text-champagne-dark">0{i + 1}</p><h3 className="mb-2 text-xl">{p.title}</h3><p className="text-sm text-taupe">{p.text}</p></Reveal>)}
          </div>
        </div>
        <div className="bg-cream py-16"><div className="container-hotel">
          <Heading className="mb-10">Why Stay With Us?</Heading>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">{why.map((w) => <li key={w} className="border-l-2 border-champagne py-1 pl-3 text-sm text-charcoal/85">{w}</li>)}</ul>
        </div></div>
      </section>
    </>
  );
}
