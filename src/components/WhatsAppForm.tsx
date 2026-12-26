import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "./ui/button";
import { WhatsAppIcon } from "./Brand";
import { formMessage, openWhatsApp, waLink } from "@/lib/whatsapp";

/** A form that writes a WhatsApp message. Each input's name becomes its label in the message. */
export function WhatsAppForm({ intro, submit, children }: { intro: string; submit: string; children: ReactNode }) {
  const [text, setText] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = [...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v)] as [string, string]);
    const t = formMessage(intro, fields);
    openWhatsApp(t); setText(t);
  };
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {children}
      <Button type="submit" className="w-full"><WhatsAppIcon />{submit}</Button>
      <p role="status" className="text-xs text-taupe">{text ? <>Your message is ready. Press send in WhatsApp. <a className="underline underline-offset-4" href={waLink(text)} target="_blank" rel="noopener noreferrer">Open it again</a></> : "Opens in WhatsApp. Nothing is sent until you press send there."}</p>
    </form>
  );
}
