import { useState } from "react";
import { menu, site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Heading } from "@/components/Heading";
import { FilterTabs } from "@/components/FilterTabs";
import { Picture } from "@/components/Picture";
import { Note } from "@/components/Note";
import { WhatsAppIcon } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/whatsapp";

const tabs = ["All", "Breakfast", "Main Dishes", "Drinks", "Desserts"] as const;
export default function Dining() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  return (
    <>
      <PageHero image="dining" eyebrow="Dining" title="Good Food. Good Moments." />
      <section className="py-24 md:py-28"><div className="container-hotel">
        <Heading className="mb-10">A menu built around fresh, familiar flavours.</Heading>
        <FilterTabs items={tabs} value={tab} onChange={setTab} label="Filter the menu" />
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {menu.filter((d) => tab === "All" || d.category === tab).map((d) => (
            <li key={d.name} className="flex gap-4">
              <div className="size-24 shrink-0 overflow-hidden"><Picture name={d.image} alt="" sizes="150px" className="h-full" /></div>
              <div className="flex-1"><div className="flex items-baseline justify-between gap-3"><h3 className="text-lg">{d.name}</h3>{d.price && <span className="whitespace-nowrap text-sm text-champagne-dark">{d.price}</span>}</div><p className="mt-1 text-sm text-taupe">{d.text}</p></div>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-xs text-taupe">Sample menu for this demo. The guesthouse will confirm what it serves and the prices.</p>
        <Note>whether meals are served, the real dishes, and the prices</Note>
        <Button asChild className="mt-8"><a href={waLink(`Hello ${site.shortName}, can I get meals during my stay? What is on the menu?`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Ask About Meals</a></Button>
      </div></section>
    </>
  );
}
