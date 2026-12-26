import { PageHero } from "@/components/PageHero";
import { Heading } from "@/components/Heading";
import { RoomShowcase } from "@/components/RoomShowcase";
import { Note } from "@/components/Note";
import { rooms } from "@/config/site";

export default function Rooms() {
  return (
    <>
      <PageHero image="room-gold" eyebrow="Accommodation" title="Stay In Comfort" />
      <section className="py-24 md:py-28"><div className="container-hotel">
        <Heading className="mb-14">Thoughtfully designed spaces for rest, relaxation and an early start.</Heading>
        <RoomShowcase />
        {rooms.some((r) => r.sample) && <p className="mt-14 text-xs text-taupe">These are sample rooms, shown to illustrate the site. The guesthouse will confirm its actual rooms and rates.</p>}
        <Note>which rooms exist, their real names, what is in them, and the rate per night</Note>
      </div></section>
    </>
  );
}
