/**
 * All pictures on the site. To replace one with a real photograph, save it over the file
 * with the same name in src/assets/images (plus the smaller "-sm" copy) and set kind to "photo".
 * Stock pictures load from Unsplash. To replace one, add your file to src/assets/images and remove its "stock" id.
 */
const large = import.meta.glob<string>(["../assets/images/*.webp", "!../assets/images/*-sm.webp"], { eager: true, import: "default", query: "?url" });
const small: Record<string, string> =
  import.meta.env.MODE === "single" ? {} : import.meta.glob<string>("../assets/images/*-sm.webp", { eager: true, import: "default", query: "?url" });

export type GalleryCategory = "Exterior" | "Rooms" | "Interiors" | "Property" | "Dining" | "Events";
type Picture = { alt: string; width: number; height: number; category?: GalleryCategory; kind: "illustration" | "stock" | "photo"; stock?: string };

export const pictures: Record<string, Picture> = {
  "ext-golden": { alt: "Two-storey guesthouse with a gold stair tower and patterned block screen in evening sun", width: 2000, height: 1125, category: "Exterior", kind: "illustration" },
  "corridor": { alt: "Upstairs corridor with petal-shaped sunlight falling through a block screen onto a gold wall", width: 800, height: 1066, category: "Interiors", kind: "illustration" },
  "room-gold": { alt: "Bedroom with a large bed, slatted timber headboard and gold wall", width: 1600, height: 1067, category: "Rooms", kind: "illustration" },
  "detail-bed": { alt: "White pillows and a woven throw with patterned sunlight across the bed", width: 800, height: 1000, category: "Rooms", kind: "illustration" },
  "veranda": { alt: "Shaded veranda with timber ceiling, round lamps and planted clay pots", width: 1200, height: 800, category: "Property", kind: "illustration" },
  "room-ox": { alt: "Twin room with two single beds against a deep red wall", width: 1280, height: 853, category: "Rooms", kind: "illustration" },
  "ext-night": { alt: "The guesthouse at night with every window lit and lamps along the path", width: 2000, height: 1125, category: "Exterior", kind: "illustration" },
  "detail-chair": { alt: "Two timber armchairs facing a wide window with greenery outside", width: 800, height: 1000, category: "Interiors", kind: "illustration" },
  "screen": { alt: "Close view of the petal-patterned block screen on the upper floor", width: 1200, height: 800, category: "Property", kind: "illustration" },
  "room-sky": { alt: "Bedroom with a soft green wall, large bed and two armchairs by the window", width: 1280, height: 853, category: "Rooms", kind: "illustration" },
  "detail-throw": { alt: "Woven throw in gold and dark red across a white bed", width: 1200, height: 800, category: "Interiors", kind: "illustration" },
  "ext-morning": { alt: "The guesthouse under a blue morning sky with palms on both sides", width: 2000, height: 1125, category: "Exterior", kind: "illustration" },
  "ext-golden-tall": { alt: "", width: 1000, height: 1500, kind: "illustration" },
  "ext-night-tall": { alt: "", width: 1000, height: 1500, kind: "illustration" },
  "ext-morning-tall": { alt: "", width: 1000, height: 1500, kind: "illustration" },
  "dining": { alt: "Restaurant with dark walls, pendant lights and set tables", width: 1600, height: 1067, category: "Dining", kind: "stock", stock: "1517248135467-4c7edcad34c4" },
  "food-breakfast": { alt: "Fried egg on toast with tomato", width: 1600, height: 1067, kind: "stock", stock: "1533089860892-a7c6f0a88666" },
  "food-chicken": { alt: "Grilled chicken with rice and vegetables", width: 1600, height: 1067, kind: "stock", stock: "1598515214211-89d3c73ae83b" },
  "food-ribs": { alt: "Grilled ribs with tomato and fries", width: 1600, height: 1067, kind: "stock", stock: "1544025162-d76694265947" },
  "food-juice": { alt: "Glass of orange juice", width: 1600, height: 1067, kind: "stock", stock: "1600271886742-f049cd451bba" },
  "food-mocktail": { alt: "Colourful fruit mocktails", width: 1600, height: 1067, kind: "stock", stock: "1544145945-f90425340c7e" },
  "food-cake": { alt: "Stacked slices of chocolate cake", width: 1600, height: 1067, kind: "stock", stock: "1606313564200-e75d5e30476c" },
  "event-hall": { alt: "Hall set with round tables for a celebration", width: 1600, height: 1067, category: "Events", kind: "stock", stock: "1519167758481-83f550bb49b3" },
  "event-wedding": { alt: "Couple on their wedding day", width: 1600, height: 1067, kind: "stock", stock: "1519741497674-611481863552" },
  "event-conference": { alt: "Speaker and screen at a conference", width: 1600, height: 1067, kind: "stock", stock: "1505373877841-8d25f7d46678" },
  "event-meeting": { alt: "People working around a meeting table", width: 1600, height: 1067, kind: "stock", stock: "1517048676732-d65bc937f952" },
  "event-birthday": { alt: "Balloons at a birthday party", width: 1600, height: 1067, kind: "stock", stock: "1530103862676-de8c9debad1d" },
};

export const galleryOrder = Object.keys(pictures).filter((k) => pictures[k].category);
const stockUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?q=75&w=${w}&auto=format&fit=crop`;
export const src = (name: string) => { const id = pictures[name]?.stock; return id ? stockUrl(id, 1600) : large[`../assets/images/${name}.webp`] ?? ""; };
export const srcSet = (name: string) => {
  const p = pictures[name];
  if (p.stock) return [300, 800, 1600].map((w) => `${stockUrl(p.stock!, w)} ${w}w`).join(", ");
  const sm = small[`../assets/images/${name}-sm.webp`];
  return sm ? `${sm} 800w, ${src(name)} ${p.width}w` : undefined;
};
