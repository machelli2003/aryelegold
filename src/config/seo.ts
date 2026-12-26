/** Page titles and descriptions. Shared by the app and by the build step that writes each page's HTML. */
export const seo = {
  "/": {
    title: "Aryele Gold Guesthouse | Guesthouse in Adjen Kotoku, Greater Accra",
    description:
      "Aryele Gold Guesthouse is in Adjen Kotoku, Greater Accra. Choose your dates, ask about a room and get an answer from the guesthouse on WhatsApp.",
  },
  "/about": {
    title: "About Aryele Gold Guesthouse | Adjen Kotoku, Ghana",
    description: "Get to know Aryele Gold, a guesthouse in Adjen Kotoku in the Greater Accra Region of Ghana.",
  },
  "/rooms": {
    title: "Rooms at Aryele Gold Guesthouse | Accommodation in Adjen Kotoku",
    description: "See the rooms at Aryele Gold Guesthouse and ask for rates and availability directly. Accommodation in Adjen Kotoku, near Amasaman.",
  },
  "/rooms/gold": {
    title: "Gold Room | Aryele Gold Guesthouse, Adjen Kotoku",
    description: "One large bed, warm light and a chair by the window. Ask Aryele Gold Guesthouse for the Gold Room.",
  },
  "/rooms/twin": {
    title: "Twin Room | Aryele Gold Guesthouse, Adjen Kotoku",
    description: "Two single beds for friends, colleagues or family sharing. Ask Aryele Gold Guesthouse for the Twin Room.",
  },
  "/rooms/garden": {
    title: "Garden Room | Aryele Gold Guesthouse, Adjen Kotoku",
    description: "A large bed, two armchairs and a wide window. Ask Aryele Gold Guesthouse for the Garden Room.",
  },
  "/experience": {
    title: "Experience Aryele Gold Guesthouse | Adjen Kotoku",
    description: "See what a stay at Aryele Gold is like, and tell the guesthouse what you need before you travel.",
  },
  "/dining": {
    title: "Dining | Aryele Gold Guesthouse, Adjen Kotoku",
    description: "A sample menu for Aryele Gold Guesthouse. Ask on WhatsApp about breakfast and meals during your stay.",
  },
  "/events": {
    title: "Events | Aryele Gold Guesthouse, Adjen Kotoku",
    description: "Planning a wedding, meeting or birthday near Amasaman? Send your event enquiry to Aryele Gold Guesthouse on WhatsApp.",
  },
  "/gallery": {
    title: "Gallery | Aryele Gold Guesthouse, Adjen Kotoku",
    description: "Pictures of the exterior, rooms and interiors planned for Aryele Gold Guesthouse in Greater Accra.",
  },
  "/contact": {
    title: "Contact Aryele Gold Guesthouse | Adjen Kotoku, Greater Accra",
    description: "Call or WhatsApp Aryele Gold Guesthouse on +233 55 086 1115, or get directions to Adjen Kotoku.",
  },
  "/enquire": {
    title: "Ask about a stay | Aryele Gold Guesthouse",
    description: "Send your dates to Aryele Gold Guesthouse on WhatsApp. The guesthouse confirms availability and price.",
  },
} as const;
export type SeoPath = keyof typeof seo;
