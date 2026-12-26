import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Enquiry } from "./whatsapp";

/** Dates, room and questions picked anywhere on the site follow the guest to the enquiry form. */
type Draft = Pick<Enquiry, "checkIn" | "checkOut" | "guests" | "room" | "questions">;
type Ctx = {
  draft: Draft; update: (d: Partial<Draft>) => void; toggleQuestion: (id: string) => void;
  notes: boolean; setNotes: (v: boolean) => void;
};
const EnquiryContext = createContext<Ctx | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>({ checkIn: "", checkOut: "", guests: 2, room: "", questions: [] });
  const [notes, setNotes] = useState(false);
  const value = useMemo<Ctx>(() => ({
    draft, notes, setNotes,
    update: (d) => setDraft((p) => ({ ...p, ...d })),
    toggleQuestion: (id) => setDraft((p) => ({ ...p, questions: p.questions.includes(id) ? p.questions.filter((q) => q !== id) : [...p.questions, id] })),
  }), [draft, notes]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}
export function useEnquiry() {
  const c = useContext(EnquiryContext);
  if (!c) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return c;
}
