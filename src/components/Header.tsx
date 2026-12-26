import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Wordmark } from "@/components/Brand";
import { site } from "@/config/site";
import { telLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const nav = [
  { to: "/", label: "Home" }, { to: "/rooms", label: "Stay" }, { to: "/experience", label: "Experience" }, { to: "/dining", label: "Dining" },
  { to: "/events", label: "Events" }, { to: "/gallery", label: "Gallery" }, { to: "/about", label: "About" }, { to: "/contact", label: "Contact" },
];
/** Pages that open with a dark picture, where the header can sit on top in ivory. */
const darkTop = new Set(nav.map((n) => n.to));

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const over = !scrolled && darkTop.has(pathname.replace(/\/$/, "") || "/");
  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-all duration-500", over ? "bg-transparent py-6 text-ivory" : "bg-ivory/95 py-4 text-charcoal shadow-sm backdrop-blur-md")}>
      <div className="container-hotel flex items-center justify-between gap-5">
        <Link to="/" aria-label={`${site.name}, home`}><Wordmark className={cn("whitespace-nowrap text-lg md:text-xl", !over && "[&>span]:text-champagne-dark")} /></Link>
        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-8">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => cn("relative pb-1 text-xs xl:text-[13px] uppercase tracking-wide transition-opacity after:absolute after:bottom-0 after:left-0 after:h-px after:bg-champagne after:transition-all hover:opacity-100 hover:after:w-full", isActive ? "after:w-full" : "opacity-85 after:w-0")}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/enquire" className={cn("hidden items-center whitespace-nowrap border px-4 py-3 text-xs xl:px-6 uppercase tracking-widest transition-colors duration-300 md:inline-flex", over ? "border-ivory/70 hover:bg-ivory hover:text-charcoal" : "border-charcoal bg-charcoal text-ivory hover:border-champagne hover:bg-champagne hover:text-charcoal")}>Book Your Stay</Link>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="-mr-2 grid size-11 place-items-center lg:hidden" aria-label="Open menu"><Menu className="size-6" strokeWidth={1.6} /></DialogTrigger>
            <DialogContent className="bg-charcoal-deep text-ivory">
              <DialogTitle className="sr-only">Menu</DialogTitle><DialogDescription className="sr-only">Pages and contact details</DialogDescription>
              <div className="container-hotel flex shrink-0 items-center justify-between py-5">
                <Wordmark className="text-lg" /><DialogClose className="-mr-2 grid size-11 place-items-center" aria-label="Close menu"><X className="size-6" strokeWidth={1.6} /></DialogClose>
              </div>
              <nav aria-label="Mobile" className="container-hotel flex flex-1 flex-col justify-center gap-1 py-4">
                {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => cn("py-2 font-display text-3xl transition-colors hover:text-champagne", isActive && "text-champagne")}>{n.label}</NavLink>)}
              </nav>
              <div className="container-hotel grid gap-3 pb-8">
                <Button asChild variant="gold"><Link to="/enquire" onClick={() => setOpen(false)}>Book Your Stay</Link></Button>
                <Button asChild variant="outline"><a href={telLink}><Phone />{site.phoneDisplay}</a></Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
