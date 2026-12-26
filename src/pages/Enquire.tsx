import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { facilities, rooms, site } from "@/config/site";
import { useEnquiry } from "@/lib/enquiry";
import { enquiryMessage, telLink, waLink } from "@/lib/whatsapp";
import { addDays, today } from "@/lib/dates";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { MessagePreview } from "@/components/MessagePreview";
import { WhatsAppIcon } from "@/components/Brand";
import { Note } from "@/components/Note";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80, "Use 80 characters or fewer."),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{9,20}$/, "Enter a phone number with at least 9 digits.").refine((v) => { const d = v.replace(/\D/g, "").length; return d >= 9 && d <= 15; }, "Enter a phone number with at least 9 digits."),
  email: z.union([z.literal(""), z.email("Enter an email like ama@example.com, or leave it empty.")]),
  checkIn: z.string().min(1, "Choose the day you arrive.").refine((v) => !v || v >= today(), "Choose today or a later day."),
  checkOut: z.string().min(1, "Choose the day you leave."),
  guests: z.number().int().min(1).max(10),
  room: z.string(),
  message: z.string().max(500, "Use 500 characters or fewer."),
}).refine((v) => !v.checkIn || !v.checkOut || v.checkOut > v.checkIn, { path: ["checkOut"], message: "Check-out must be after check-in." });
type Form = z.infer<typeof schema>;

export default function Enquire() {
  const { draft, update, toggleQuestion } = useEnquiry();
  const [sent, setSent] = useState<{ text: string; blocked: boolean } | null>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const { register, handleSubmit, control, setValue, getValues, formState: { errors, isSubmitted } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "", message: "", checkIn: draft.checkIn, checkOut: draft.checkOut, guests: draft.guests, room: draft.room },
  });
  const values = useWatch({ control });
  const { checkIn = "", checkOut = "", guests = 1, room = "" } = values;
  useEffect(() => update({ checkIn, checkOut, guests, room }), [checkIn, checkOut, guests, room]); // keep choices if the guest looks at another page
  useEffect(() => { if (sent) { done.current?.focus(); window.scrollTo({ top: 0 }); } }, [sent]);

  const submit = handleSubmit((v) => {
    const text = enquiryMessage({ ...v, questions: draft.questions });
    const win = window.open(waLink(text), "_blank");
    if (win) win.opener = null;
    setSent({ text, blocked: !win });
  });

  if (sent) return (
    <div className="container-hotel grid min-h-svh content-center gap-10 pb-20 pt-32 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 ref={done} tabIndex={-1} className="section-heading outline-none">{sent.blocked ? "WhatsApp did not open." : "Now press send in WhatsApp."}</h1>
        <p role="status" className="mt-6 max-w-md leading-relaxed text-taupe">{sent.blocked ? "Your browser stopped the new window. Your message is ready, so open it with the button below." : "Your message is written and waiting there. The guesthouse only sees it once you send it."}</p>
        <p className="mt-4 max-w-md font-medium">This is not a booking yet. The guesthouse will reply to confirm the room and the price.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild><a href={waLink(sent.text)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Open WhatsApp{sent.blocked ? "" : " again"}</a></Button>
          <Button variant="outlineDark" onClick={() => setSent(null)}>Change my enquiry</Button>
        </div>
        <p className="mt-6">No WhatsApp? Call <a className="underline underline-offset-4" href={telLink}>{site.phoneDisplay}</a>.</p>
      </div>
      <figure className="self-start border border-charcoal/5 bg-cream p-6"><p className="whitespace-pre-wrap rounded-lg rounded-tr-none bg-[#d8f5c8] px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere]">{sent.text}</p></figure>
    </div>
  );

  return (
    <div className="container-hotel grid gap-12 pb-20 pt-28 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:pb-28 lg:pt-36">
      <div>
        <p className="eyebrow mb-4">Reservations</p><h1 className="section-heading">Book Your Stay</h1>
        <p className="mt-5 max-w-lg leading-relaxed text-taupe">Fill this in and we will write the WhatsApp message for you. The guesthouse replies to confirm the room and the price.</p>
        <Note>that +233 55 086 1115 is on WhatsApp and who answers it</Note>
        <form onSubmit={submit} noValidate className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2">
          <Field id="checkIn" label="Check-in" error={errors.checkIn?.message}>{(a) => <Input type="date" min={today()} {...register("checkIn", { onChange: (e) => { const v = e.target.value; if (v && getValues("checkOut") <= v) setValue("checkOut", addDays(v, 1), { shouldValidate: isSubmitted }); } })} {...a} />}</Field>
          <Field id="checkOut" label="Check-out" error={errors.checkOut?.message}>{(a) => <Input type="date" min={addDays(checkIn || today(), 1)} {...register("checkOut")} {...a} />}</Field>
          <Field id="guests" label="Guests" error={errors.guests?.message}>{(a) => <Select {...register("guests", { valueAsNumber: true })} {...a}>{Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</Select>}</Field>
          <Field id="room" label="Room">{(a) => <Select {...register("room")} {...a}><option value="">Any available room</option>{rooms.map((r) => <option key={r.id} value={r.id}>{r.name}{r.sample ? " (sample)" : ""}</option>)}</Select>}</Field>
          <Field id="name" label="Full name" className="sm:col-span-2" error={errors.name?.message}>{(a) => <Input autoComplete="name" {...register("name")} {...a} />}</Field>
          <Field id="phone" label="Phone number" error={errors.phone?.message}>{(a) => <Input type="tel" autoComplete="tel" placeholder="024 000 0000" {...register("phone")} {...a} />}</Field>
          <Field id="email" label="Email (optional)" error={errors.email?.message}>{(a) => <Input type="email" autoComplete="email" {...register("email")} {...a} />}</Field>
          <fieldset className="sm:col-span-2">
            <legend className="mb-3 text-xs uppercase tracking-widest text-taupe">Anything to check? (optional)</legend>
            <div className="flex flex-wrap gap-2">
              {facilities.filter((f) => f.status === "ask").map((f) => (
                <label key={f.id} className="cursor-pointer"><input type="checkbox" className="peer sr-only" checked={draft.questions.includes(f.id)} onChange={() => toggleQuestion(f.id)} />
                  <span className="flex min-h-10 items-center border border-charcoal/20 px-4 text-sm transition-colors hover:border-champagne peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-champagne">{f.name}</span></label>
              ))}
            </div>
          </fieldset>
          <Field id="message" label="Message (optional)" hint="Arrival time, children, anything the guesthouse should know." className="sm:col-span-2" error={errors.message?.message}>{(a) => <Textarea {...register("message")} {...a} />}</Field>
          <div className="sm:col-span-2">
            {isSubmitted && Object.keys(errors).length > 0 && <p role="alert" className="mb-4 text-sm font-medium text-[#a10f1c]">Some details need another look. They are marked above.</p>}
            <Button type="submit" className="w-full sm:w-auto"><WhatsAppIcon />Continue in WhatsApp</Button>
            <p className="mt-4 text-xs text-taupe">Your details stay on this device until you press send in WhatsApp.</p>
          </div>
        </form>
      </div>
      <aside aria-label="Your message" className="max-lg:hidden"><div className="sticky top-28"><h2 className="mb-4 text-xl">Your message so far</h2><MessagePreview enquiry={{ ...values, questions: draft.questions }} /></div></aside>
    </div>
  );
}
