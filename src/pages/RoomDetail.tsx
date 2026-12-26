import { type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { rooms } from "@/config/site";
import { Picture } from "@/components/Picture";
import { Note } from "@/components/Note";
import { WhatsAppIcon } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { useEnquiry } from "@/lib/enquiry";
import { enquiryMessage, waLink } from "@/lib/whatsapp";
import { addDays, today } from "@/lib/dates";
import NotFound from "./NotFound";

export default function RoomDetail() {
  const { id } = useParams();
  const room = rooms.find((r) => r.id === id);
  const { draft, update } = useEnquiry();
  const go = useNavigate();
  if (!room) return <NotFound />;
  const submit = (e: FormEvent) => { e.preventDefault(); update({ room: room.id }); go("/enquire"); };
  return (
    <div className="pb-32 pt-28 md:pb-24 md:pt-32"><div className="container-hotel">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-taupe"><Link to="/rooms" className="underline-offset-4 hover:underline">Rooms</Link> / {room.name}</nav>
      <div className="mb-12 grid grid-cols-2 gap-3">
        <div className="col-span-2 aspect-[4/3] overflow-hidden md:aspect-[2/1]"><Picture name={room.image} eager className="h-full" /></div>
        {room.details.map((d) => <div key={d} className="aspect-[4/3] overflow-hidden"><Picture name={d} sizes="50vw" className="h-full" /></div>)}
      </div>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <h1 className="mb-4 text-4xl">{room.name}</h1>
          <p className="mb-8 max-w-xl leading-relaxed text-taupe">{room.description}</p>
          <dl className="mb-8 flex gap-10 text-sm">
            <div><dt className="mb-1 text-xs uppercase tracking-widest text-taupe">Capacity</dt><dd>{room.capacity}</dd></div>
            <div><dt className="mb-1 text-xs uppercase tracking-widest text-taupe">Bed</dt><dd>{room.bed}</dd></div>
          </dl>
          <h2 className="mb-4 font-sans text-xs uppercase tracking-widest text-taupe">In the room</h2>
          <ul className="grid gap-3 sm:grid-cols-2">{room.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm text-charcoal/85"><Check className="size-4 shrink-0 text-champagne-dark" />{f}</li>)}</ul>
          <Note>whether this room exists, its real name, what is in it, and the rate per night</Note>
        </div>
        <div className="h-fit border border-charcoal/5 bg-cream p-7 md:sticky md:top-28">
          <p className="mb-1 font-display text-2xl">{room.price || "Ask for the rate"}</p>
          <p className="mb-6 text-xs text-taupe">{room.sample ? "Sample room. " : ""}The guesthouse confirms the room and the price.</p>
          <form onSubmit={submit} className="space-y-4 [&_.box-input]:bg-ivory">
            <Field id="d-in" label="Check-in">{(a) => <Input type="date" required min={today()} value={draft.checkIn} onChange={(e) => { const v = e.target.value; update({ checkIn: v, checkOut: v && draft.checkOut <= v ? addDays(v, 1) : draft.checkOut }); }} {...a} />}</Field>
            <Field id="d-out" label="Check-out">{(a) => <Input type="date" required min={addDays(draft.checkIn || today(), 1)} value={draft.checkOut} onChange={(e) => update({ checkOut: e.target.value })} {...a} />}</Field>
            <Field id="d-guests" label="Guests">{(a) => <Select value={draft.guests} onChange={(e) => update({ guests: +e.target.value })} {...a}>{Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? "Guests" : "Guest"}</option>)}</Select>}</Field>
            <Button type="submit" className="w-full">Book Now</Button>
            <Button asChild variant="outlineDark" className="w-full"><a href={waLink(enquiryMessage({ ...draft, room: room.id }))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a></Button>
          </form>
        </div>
      </div>
    </div>
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-charcoal/10 bg-ivory p-4 md:hidden"><Button asChild className="w-full"><Link to="/enquire" onClick={() => update({ room: room.id })}>Book The {room.name}</Link></Button></div>
    </div>
  );
}
