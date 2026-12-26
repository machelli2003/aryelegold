/**
 * Everything management can change lives in this file:
 * contact details, rooms, prices, facilities, location, social links.
 */
export const site = {
  name: "Aryele Gold Guesthouse",
  shortName: "Aryele Gold",
  /** International format, digits only. Used for tel: and wa.me links. */
  phone: "233550861115",
  phoneDisplay: "+233 55 086 1115",
  /** Change only if WhatsApp uses a different number from calls. */
  whatsapp: "233550861115",
  /** Shown on the contact page once filled in. */
  email: "",
  location: {
    town: "Adjen Kotoku",
    region: "Greater Accra Region",
    country: "Ghana",
    /** Paste the exact Google Maps pin, Plus Code or GhanaPost address here. Used in place of the town name. */
    exactPin: "",
  },
  /** Icons appear in the footer only for links that are filled in. */
  social: { facebook: "", instagram: "", tiktok: "" },
  /** e.g. "2pm". Leave empty until confirmed. */
  checkIn: "",
  checkOut: "",
};

export type RoomId = "gold" | "twin" | "garden";
export type Room = {
  id: RoomId;
  name: string;
  /** Sample rooms are labelled on the site. Set to false once the hotel confirms the room exists. */
  sample: boolean;
  summary: string;
  description: string;
  features: string[];
  /** e.g. "GHS 350 a night". Leave empty to show "Ask for rate". */
  price: string;
  capacity: string;
  bed: string;
  image: string;
  /** Two more pictures for the room's own page. */
  details: [string, string];
};

export const rooms: Room[] = [
  {
    id: "gold",
    name: "Gold Room",
    sample: true,
    summary: "One large bed against a wall the colour of late afternoon.",
    description: "A wide bed, a lamp on each side and a chair by the window for the last hour of sun.",
    features: ["One large bed", "Two bedside lamps", "Chair by the window"],
    price: "",
    image: "room-gold",
    details: ["detail-bed", "corridor"],
    capacity: "1 to 2 guests",
    bed: "1 large bed",
  },
  {
    id: "twin",
    name: "Twin Room",
    sample: true,
    summary: "Two single beds, for friends, colleagues or family sharing.",
    description: "Two beds with space between them, so nobody has to climb over anybody. Good for a work trip or a family visit.",
    features: ["Two single beds", "Shared bedside table", "Wooden floor"],
    price: "",
    image: "room-ox",
    details: ["detail-throw", "veranda"],
    capacity: "2 guests",
    bed: "2 single beds",
  },
  {
    id: "garden",
    name: "Garden Room",
    sample: true,
    summary: "A large bed, two armchairs and a wide window onto green.",
    description: "The most space to sit. Two armchairs face the window, which makes this the one to ask for if you are staying longer than a night.",
    features: ["One large bed", "Two armchairs", "Wide window"],
    price: "",
    image: "room-sky",
    details: ["detail-chair", "screen"],
    capacity: "1 to 2 guests",
    bed: "1 large bed",
  },
];

/**
 * status "ask": guests can ask about it, and the site does not claim the hotel has it.
 * status "confirmed": listed as a facility of the hotel.
 * status "hidden": not shown.
 */
export type Facility = { id: string; name: string; question: string; status: "ask" | "confirmed" | "hidden" };
export const facilities: Facility[] = [
  { id: "parking", name: "Parking", question: "Is there parking on site?", status: "ask" },
  { id: "breakfast", name: "Breakfast", question: "Is breakfast available?", status: "ask" },
  { id: "wifi", name: "Wi-Fi", question: "Is there Wi-Fi in the rooms?", status: "ask" },
  { id: "restaurant", name: "Restaurant", question: "Can I get lunch or dinner there?", status: "ask" },
  { id: "bar", name: "Bar", question: "Is there a bar?", status: "ask" },
  { id: "pool", name: "Swimming pool", question: "Is there a swimming pool?", status: "ask" },
  { id: "conference", name: "Meeting space", question: "Can you host a meeting or event?", status: "ask" },
  { id: "services", name: "Guest services", question: "Can you help with laundry or an airport pick-up?", status: "ask" },
];

export type Dish = { name: string; text: string; category: "Breakfast" | "Main Dishes" | "Drinks" | "Desserts"; image: string; /** e.g. "GHS 45". Leave empty until the kitchen confirms it. */ price: string };
/** Sample menu, labelled as a sample on the page. Replace with what the kitchen really serves. */
export const menu: Dish[] = [
  { name: "Egg Breakfast", text: "Fried egg on toast with tomato and greens.", category: "Breakfast", image: "food-breakfast", price: "" },
  { name: "Grilled Chicken", text: "Served with rice and vegetables.", category: "Main Dishes", image: "food-chicken", price: "" },
  { name: "Grilled Ribs", text: "Served with tomato, fries and a dip.", category: "Main Dishes", image: "food-ribs", price: "" },
  { name: "Fresh Juice", text: "Orange, squeezed and served cold.", category: "Drinks", image: "food-juice", price: "" },
  { name: "Fruit Mocktails", text: "Bright, fruity and served over ice.", category: "Drinks", image: "food-mocktail", price: "" },
  { name: "Chocolate Cake", text: "Rich, dark and cut generously.", category: "Desserts", image: "food-cake", price: "" },
];

export const eventTypes = [
  { name: "Weddings", image: "event-wedding" }, { name: "Conferences", image: "event-conference" }, { name: "Corporate Meetings", image: "event-meeting" },
  { name: "Birthdays", image: "event-birthday" }, { name: "Celebrations", image: "event-hall" },
];
