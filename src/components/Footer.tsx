import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav } from "./Header";
import { WhatsAppIcon, Wordmark } from "./Brand";
import { site } from "@/config/site";
import { directionsLink, openWhatsApp, telLink, waLink } from "@/lib/whatsapp";
import { useEnquiry } from "@/lib/enquiry";

const link = "text-sm text-ivory/75 transition-colors hover:text-champagne";
export function Footer() {
  const { notes, setNotes } = useEnquiry();
  const [q, setQ] = useState("");
  const social = Object.entries(site.social).filter(([, url]) => url);
  const ask = (e: FormEvent) => { e.preventDefault(); openWhatsApp(`Hello ${site.shortName}, ${q.trim()}`); };
  return (
    <footer className="bg-charcoal-deep text-ivory">
      <div className="container-hotel grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="mb-4"><Wordmark className="text-xl" /></p>
          <p className="max-w-xs text-sm leading-relaxed text-ivory/65">A guesthouse in {site.location.town}, Ghana. Comfortable rooms, a warm welcome, and an answer before you travel.</p>
          {social.length > 0 && <div className="mt-6 flex gap-4">{social.map(([k, url]) => <a key={k} className={`${link} capitalize`} href={url} target="_blank" rel="noopener noreferrer">{k}</a>)}</div>}
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-5 text-ivory/60">Navigation</p>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1">{nav.map((n) => <li key={n.to}><Link className={link} to={n.to}>{n.label}</Link></li>)}</ul>
        </nav>
        <div>
          <p className="eyebrow mb-5 text-ivory/60">Contact</p>
          <ul className="space-y-3 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-champagne">
            <li><a className={`${link} flex items-center gap-2`} href={telLink}><Phone />{site.phoneDisplay}</a></li>
            <li><a className={`${link} flex items-center gap-2`} href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a></li>
            {site.email && <li><a className={`${link} flex items-center gap-2`} href={`mailto:${site.email}`}><Mail />{site.email}</a></li>}
            <li><a className={`${link} flex items-center gap-2`} href={directionsLink} target="_blank" rel="noopener noreferrer"><MapPin />{site.location.town}, {site.location.country}</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-5 text-ivory/60">Ask a question</p>
          <p className="mb-4 text-sm text-ivory/65">Type it here and send it on WhatsApp.</p>
          <form onSubmit={ask} className="flex items-center border-b border-ivory/30 transition-colors focus-within:border-champagne">
            <input required maxLength={300} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Your question" placeholder="Your question" className="min-w-0 flex-1 bg-transparent py-2 text-base placeholder:text-ivory/50 focus:outline-none md:text-sm" />
            <button type="submit" className="py-2 pl-3 text-xs uppercase tracking-wide text-champagne hover:text-ivory">Send</button>
          </form>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-hotel flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-ivory/60 max-md:pb-24 md:flex-row md:pr-28 md:text-left">
          <p>© {new Date().getFullYear()} {site.name}. Pictures are 3D illustrations and stock photos, not photographs of the guesthouse.</p>
          <p className="flex flex-wrap justify-center gap-x-6 gap-y-2 whitespace-nowrap">
            <button type="button" aria-pressed={notes} onClick={() => setNotes(!notes)} className="underline underline-offset-4 hover:text-champagne">{notes ? "Hide owner notes" : "Show owner notes"}</button>
            <span className="tracking-wide">Website concept by Machellix</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
