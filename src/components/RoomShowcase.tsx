import { Link } from "react-router-dom";
import { rooms, type Room } from "@/config/site";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { useEnquiry } from "@/lib/enquiry";

function RoomCard({ room }: { room: Room }) {
  const { update } = useEnquiry();
  const to = `/rooms/${room.id}`;
  return (
    <article className="group">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="mb-5 block aspect-[4/3] overflow-hidden"><Picture name={room.image} alt="" sizes="(min-width: 768px) 32vw, 100vw" className="h-full transition-transform duration-700 group-hover:scale-105" /></Link>
      <div className="flex items-start justify-between gap-4">
        <div><h3 className="mb-1 text-xl">{room.name}</h3><p className="text-sm text-taupe">{room.summary}</p></div>
        <p className="shrink-0 whitespace-nowrap text-right text-sm text-champagne-dark">{room.price || "Ask for rate"}{room.sample && <span className="block text-[11px] text-taupe">sample room</span>}</p>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-taupe">{room.features.map((f) => <li key={f} className="before:mr-1 before:content-['·'] first:before:content-none">{f}</li>)}</ul>
      <div className="mt-5 flex items-center gap-6">
        <Link to={to} aria-label={`View ${room.name}`} className="border-b border-charcoal/30 pb-0.5 text-xs uppercase tracking-widest transition-colors hover:border-champagne hover:text-champagne-dark">View Room</Link>
        <Link to="/enquire" aria-label={`Book ${room.name}`} onClick={() => update({ room: room.id })} className="bg-charcoal px-5 py-2.5 text-xs uppercase tracking-widest text-ivory transition-colors hover:bg-champagne hover:text-charcoal">Book Now</Link>
      </div>
    </article>
  );
}
export function RoomShowcase() {
  return <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">{rooms.map((r, i) => <Reveal key={r.id} delay={i * 0.1}><RoomCard room={r} /></Reveal>)}</div>;
}
