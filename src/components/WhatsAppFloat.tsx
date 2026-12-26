import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { WhatsAppIcon } from "./Brand";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
export function WhatsAppFloat() {
  const { pathname } = useLocation();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const f = () => setPast(window.scrollY > window.innerHeight);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [pathname]);
  if (pathname === "/enquire") return null; // this page already ends in WhatsApp
  const roomPage = /^\/rooms\/./.test(pathname); // has its own bar along the bottom on phones
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className={cn("group fixed right-6 z-30 flex items-center rounded-full bg-[#25d366] p-3.5 text-white shadow-lg transition-all duration-300 hover:pr-5", roomPage ? "bottom-24 md:bottom-6" : "bottom-6", pathname === "/" && !past && "max-md:hidden")}>
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium text-charcoal transition-all duration-300 group-hover:ml-2 group-hover:max-w-[140px] group-focus-visible:ml-2 group-focus-visible:max-w-[140px]">Chat with us</span>
    </a>
  );
}
