import { Link } from "react-router-dom";
import * as Checkbox from "@radix-ui/react-checkbox";
import { Car, Check, Coffee, ConciergeBell, Martini, Presentation, UtensilsCrossed, Waves, Wifi, type LucideIcon } from "lucide-react";
import { facilities } from "@/config/site";
import { Heading } from "./Heading";
import { Note } from "./Note";
import { WhatsAppIcon } from "./Brand";
import { Button } from "./ui/button";
import { useEnquiry } from "@/lib/enquiry";
import { enquiryMessage, waLink } from "@/lib/whatsapp";

const icons: Record<string, LucideIcon> = { parking: Car, breakfast: Coffee, wifi: Wifi, restaurant: UtensilsCrossed, bar: Martini, pool: Waves, conference: Presentation, services: ConciergeBell };

/** Confirmed facilities are listed. Anything still marked "ask" can be ticked and sent as a question. */
export function FacilityQuestions() {
  const { draft, toggleQuestion } = useEnquiry();
  const confirmed = facilities.filter((f) => f.status === "confirmed");
  const ask = facilities.filter((f) => f.status === "ask");
  const n = draft.questions.length;
  return (
    <section id="facilities" className="bg-cream py-24 md:py-28"><div className="container-hotel">
      {confirmed.length > 0 && <>
        <Heading className="mb-10">At the guesthouse</Heading>
        <ul className="mb-20 grid grid-cols-2 gap-5 md:grid-cols-4">{confirmed.map((f) => { const I = icons[f.id] ?? Check; return <li key={f.id} className="flex items-center gap-3 border-l-2 border-champagne py-1 pl-3 text-sm"><I className="size-5" strokeWidth={1.5} />{f.name}</li>; })}</ul>
      </>}
      {ask.length > 0 && <>
        <Heading eyebrow="Before You Travel">What do you need for a good stay?</Heading>
        <p className="mb-10 mt-5 max-w-xl leading-relaxed text-taupe">Tick anything that matters to you. The guesthouse will tell you what it has, so there are no surprises at the door.</p>
        <Note>which of these the guesthouse really has. Once confirmed, each one moves from a question to a listed facility</Note>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ask.map((f) => {
            const I = icons[f.id] ?? ConciergeBell; const on = draft.questions.includes(f.id);
            return (
              <li key={f.id}><label htmlFor={`q-${f.id}`} className={`flex h-full cursor-pointer flex-col border bg-ivory p-6 transition-colors ${on ? "border-champagne-dark" : "border-charcoal/10 hover:border-champagne"}`}>
                <span className="mb-5 flex items-center justify-between"><I className="size-6 text-champagne-dark" strokeWidth={1.4} aria-hidden="true" />
                  <Checkbox.Root id={`q-${f.id}`} checked={on} onCheckedChange={() => toggleQuestion(f.id)} className="grid size-6 place-items-center border border-charcoal/40 data-[state=checked]:border-charcoal data-[state=checked]:bg-charcoal data-[state=checked]:text-ivory"><Checkbox.Indicator><Check className="size-4" /></Checkbox.Indicator></Checkbox.Root></span>
                <span className="mb-1 font-display text-lg">{f.name}</span><span className="text-sm text-taupe">{f.question}</span>
              </label></li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild><Link to="/enquire">{n ? `Ask ${n} ${n === 1 ? "question" : "questions"} with my dates` : "Ask about a stay"}</Link></Button>
          <Button asChild variant="outlineDark"><a href={waLink(enquiryMessage(draft))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Just WhatsApp</a></Button>
        </div>
      </>}
    </div></section>
  );
}
