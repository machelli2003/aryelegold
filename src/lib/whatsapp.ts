import { site, rooms, facilities } from "@/config/site";
import { formatDate, nights } from "./dates";

export type Enquiry = {
  name: string; phone: string; email: string;
  checkIn: string; checkOut: string; guests: number;
  room: string; message: string; questions: string[];
};

/** Strips control characters and trims, so pasted text cannot break the message. */
const clean = (s: string) => s.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").trim();

export function enquiryMessage(e: Partial<Enquiry>) {
  const room = rooms.find((r) => r.id === e.room);
  const lines = [`Hello ${site.shortName}, I would like to ask about a stay.`, ""];
  if (e.name) lines.push(`Name: ${clean(e.name)}`);
  if (e.phone) lines.push(`Phone: ${clean(e.phone)}`);
  if (e.email) lines.push(`Email: ${clean(e.email)}`);
  if (e.checkIn) lines.push(`Check-in: ${formatDate(e.checkIn)}`);
  if (e.checkOut) {
    const n = e.checkIn ? nights(e.checkIn, e.checkOut) : 0;
    lines.push(`Check-out: ${formatDate(e.checkOut)}${n > 0 ? ` (${n} ${n === 1 ? "night" : "nights"})` : ""}`);
  }
  if (e.guests) lines.push(`Guests: ${e.guests}`);
  lines.push(`Room: ${room ? room.name : "Any available room"}`);
  const asks = facilities.filter((f) => e.questions?.includes(f.id));
  if (asks.length) lines.push("", "I would also like to know:", ...asks.map((f) => `- ${f.question}`));
  if (e.message?.trim()) lines.push("", clean(e.message));
  lines.push("", "Please confirm if a room is available and the price.");
  return lines.join("\n");
}

export const generalMessage = `Hello ${site.shortName}, I have a question about staying with you.`;
export const waLink = (text = generalMessage) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
/** Opens WhatsApp in a new tab. Returns false when the browser blocked it. */
export function openWhatsApp(text: string) {
  const w = window.open(waLink(text), "_blank");
  if (w) w.opener = null;
  return !!w;
}
/** Turns a simple form into a message, skipping anything left empty. */
export const formMessage = (intro: string, fields: [label: string, value: string][]) =>
  [`Hello ${site.shortName}, ${intro}`, "", ...fields.filter(([, v]) => clean(v)).map(([k, v]) => `${k}: ${clean(v)}`)].join("\n");
export const telLink = `tel:+${site.phone}`;

const place = site.location.exactPin || `${site.location.town}, Greater Accra, Ghana`;
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=13&output=embed`;
