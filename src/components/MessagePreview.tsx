import { enquiryMessage, type Enquiry } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
/** Shows the exact WhatsApp message the hotel will receive. */
export function MessagePreview({ enquiry, className }: { enquiry: Partial<Enquiry>; className?: string }) {
  return (
    <figure className={cn("border border-charcoal/5 bg-cream p-6", className)}>
      <figcaption className="mb-4 text-xs uppercase tracking-widest text-taupe">To {site.shortName}, {site.phoneDisplay}</figcaption>
      <p className="ml-auto w-fit max-w-[34rem] whitespace-pre-wrap rounded-lg rounded-tr-none bg-[#d8f5c8] px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere]">{enquiryMessage(enquiry)}</p>
    </figure>
  );
}
