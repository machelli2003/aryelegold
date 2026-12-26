import { eventTypes } from "@/config/site";
import { today } from "@/lib/dates";
import { PageHero } from "@/components/PageHero";
import { Heading } from "@/components/Heading";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { Note } from "@/components/Note";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { Field, Input, Select, Textarea } from "@/components/ui/field";

const details = [["Capacity", "Available on request"], ["Seating options", "Available on request"], ["Catering", "Ask the guesthouse"], ["Rooms for your guests", "Ask with your dates"]];
export default function Events() {
  return (
    <>
      <PageHero image="event-hall" eyebrow="Celebrations" title="Make Your Moment Matter" />
      <section className="py-24 md:py-28"><div className="container-hotel">
        <Heading className="mb-12">What are you planning?</Heading>
        <ul className="mb-24 grid grid-cols-2 gap-4 md:grid-cols-5">
          {eventTypes.map((e, i) => (
            <li key={e.name} className={`group relative overflow-hidden ${i === 4 ? "max-md:col-span-2 max-md:aspect-[2/1] md:aspect-[3/4]" : "aspect-[3/4]"}`}>
              <Picture name={e.image} alt="" sizes="(min-width: 768px) 32vw, 90vw" className="h-full transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 to-transparent" />
              <p className="absolute inset-x-3 bottom-3 text-sm font-medium text-ivory">{e.name}</p>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <Reveal>
            <h2 className="section-heading mb-8">Event Details</h2>
            <dl className="space-y-4 text-sm">{details.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-charcoal/10 pb-3"><dt>{k}</dt><dd className="text-right text-taupe">{v}</dd></div>)}</dl>
            <p className="mt-6 text-xs text-taupe">Pictures are examples. The guesthouse will confirm which events it can host.</p>
            <Note>whether the guesthouse hosts events, the space, how many people it holds, and what it costs</Note>
          </Reveal>
          <div>
            <h2 className="section-heading mb-8">Plan Your Event</h2>
            <WhatsAppForm intro="I would like to ask about hosting an event." submit="Send Enquiry">
              <div className="grid grid-cols-2 gap-4">
                <Field id="e-name" label="Name">{(a) => <Input required name="Name" autoComplete="name" maxLength={80} {...a} />}</Field>
                <Field id="e-phone" label="Phone">{(a) => <Input required name="Phone" type="tel" autoComplete="tel" maxLength={20} {...a} />}</Field>
                <Field id="e-type" label="Event type">{(a) => <Select name="Event" {...a}>{eventTypes.map((t) => <option key={t.name}>{t.name}</option>)}<option>Other</option></Select>}</Field>
                <Field id="e-date" label="Date">{(a) => <Input required name="Date" type="date" min={today()} {...a} />}</Field>
              </div>
              <Field id="e-guests" label="Number of guests">{(a) => <Input required name="Guests" type="number" min={1} max={5000} inputMode="numeric" {...a} />}</Field>
              <Field id="e-msg" label="Message (optional)">{(a) => <Textarea name="Message" rows={3} maxLength={500} {...a} />}</Field>
            </WhatsAppForm>
          </div>
        </div>
      </div></section>
    </>
  );
}
