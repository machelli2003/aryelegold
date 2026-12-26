import { type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { BedDouble, CalendarDays, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { rooms } from "@/config/site";
import { useEnquiry } from "@/lib/enquiry";
import { addDays, today } from "@/lib/dates";

const cap = "mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-taupe [&_svg]:size-3.5";
export function StayBar() {
  const { draft, update } = useEnquiry();
  const go = useNavigate();
  const submit = (e: FormEvent) => { e.preventDefault(); go("/enquire"); };
  return (
    <div className="relative z-20 -mt-20 md:-mt-14"><div className="container-hotel">
      <form onSubmit={submit} aria-label="Check a stay" className="grid grid-cols-1 items-end gap-6 border border-charcoal/5 bg-ivory px-6 py-7 shadow-xl md:grid-cols-5 md:gap-5 md:px-10 md:py-8">
        <label><span className={cap}><CalendarDays />Check-in</span>
          <input type="date" required className="underline-input" min={today()} value={draft.checkIn} onChange={(e) => { const v = e.target.value; update({ checkIn: v, checkOut: v && draft.checkOut <= v ? addDays(v, 1) : draft.checkOut }); }} /></label>
        <label><span className={cap}><CalendarDays />Check-out</span>
          <input type="date" required className="underline-input" min={addDays(draft.checkIn || today(), 1)} value={draft.checkOut} onChange={(e) => update({ checkOut: e.target.value })} /></label>
        <label><span className={cap}><Users />Guests</span>
          <select className="underline-input h-9" value={draft.guests} onChange={(e) => update({ guests: +e.target.value })}>{Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? "Guests" : "Guest"}</option>)}</select></label>
        <label><span className={cap}><BedDouble />Room type</span>
          <select className="underline-input h-9" value={draft.room} onChange={(e) => update({ room: e.target.value })}><option value="">Any Room</option>{rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
        <Button type="submit" className="h-[46px] w-full whitespace-nowrap px-3 max-xl:md:text-xs"><Search className="md:max-lg:hidden" />Check Availability</Button>
      </form>
    </div></div>
  );
}
