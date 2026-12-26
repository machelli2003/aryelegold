import { useState } from "react";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/config/site";
import { directionsLink, mapEmbed, telLink, waLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/PageHero";
import { Heading } from "@/components/Heading";
import { Input, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/Brand";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { Note } from "@/components/Note";

const row = "flex items-start gap-3 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-champagne-dark";
export default function Contact() {
  const [map, setMap] = useState(false);
  return (
    <>
      <PageHero image="ext-night" eyebrow="Contact" title="We'd Love To Hear From You" />
      <section className="py-24 md:py-28"><div className="container-hotel grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <Heading className="mb-8">Get In Touch</Heading>
          <ul className="mb-10 space-y-5 text-sm text-charcoal/85">
            <li><a className={`${row} hover:text-champagne-dark`} href={telLink}><Phone />{site.phoneDisplay}</a></li>
            <li><a className={`${row} hover:text-champagne-dark`} href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Chat on WhatsApp</a></li>
            {site.email && <li><a className={`${row} hover:text-champagne-dark`} href={`mailto:${site.email}`}><Mail />{site.email}</a></li>}
            <li className={row}><MapPin />{site.location.town}, {site.location.region}, {site.location.country}</li>
            <li className={row}><Navigation /><span className="max-w-sm">From the Accra to Nsawam highway, turn off at Medie Junction and follow the road into town. Call when you get close for the last few turns.</span></li>
          </ul>
          <Note>the exact map pin, Plus Code or GhanaPost address, these directions, the best hours to call, and an email address</Note>
          <div className="relative aspect-[4/3] overflow-hidden border border-charcoal/10 bg-cream">
            {map ? <iframe title={`Map of ${site.location.town}`} src={mapEmbed} className="absolute inset-0 size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              : <div className="grid h-full place-content-center justify-items-center gap-4 p-6 text-center"><Button variant="outlineDark" onClick={() => setMap(true)}><MapPin />Show The Map</Button><p className="text-xs text-taupe">Shows the town. Loads from Google Maps.</p></div>}
          </div>
          <Button asChild variant="outlineDark" className="mt-4 w-full"><a href={directionsLink} target="_blank" rel="noopener noreferrer">Get Directions</a></Button>
        </div>
        <div>
          <Heading className="mb-8">Send A Message</Heading>
          <WhatsAppForm intro="I have a message for you." submit="Send Message">
            <div className="grid grid-cols-2 gap-4">
              <Input required name="Name" aria-label="Name" placeholder="Name" autoComplete="name" maxLength={80} />
              <Input required name="Phone" type="tel" aria-label="Phone" placeholder="Phone" autoComplete="tel" maxLength={20} />
            </div>
            <Input required name="Subject" aria-label="Subject" placeholder="Subject" maxLength={100} />
            <Textarea required name="Message" aria-label="Message" placeholder="Message" rows={5} maxLength={600} />
          </WhatsAppForm>
        </div>
      </div></section>
    </>
  );
}
