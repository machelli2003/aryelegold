import { useEnquiry } from "@/lib/enquiry";
/** Shown only while "Owner notes" is switched on in the footer. Marks what the hotel still has to confirm. */
export function Note({ children }: { children: string }) {
  const { notes } = useEnquiry();
  if (!notes) return null;
  return <p className="my-4 w-fit max-w-prose border border-dashed border-[#0b5c8a] bg-white px-3 py-2 text-left text-sm font-medium text-[#0b4a70]">To confirm: {children}</p>;
}
