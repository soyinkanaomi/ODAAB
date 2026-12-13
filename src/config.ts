
// Pin used for the map and the Maps / Directions buttons.
// This is the Aradagun Bus Stop pin. Replace it with the yard's exact pin
// (latitude,longitude) when the client sends it.
export const YARD_COORDS = "6.4417711,2.9490124";
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${YARD_COORDS}`;
export const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${YARD_COORDS}`;
export const MAP_EMBED_SRC = `https://www.google.com/maps?q=${YARD_COORDS}&z=16&output=embed`;
export const CONFIG = {
  whatsapp: "2349135435743", // Client number
  phoneDisplay: "0913 543 5743",
  phoneDisplay2: "0802 690 2323",
  email: "ayotundeolatunde@gmail.com", // TEST — update when you have the client's business email
  address:
    "Boluwatife Multipurpose Market, Opposite Skyline Furniture House, Aradagun, Badagry, Lagos",
};

export const waLink = (text: string) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV_LINKS = [
  { label: "Materials", href: "#stock" },
  { label: "Our story", href: "#story" },
  { label: "How it works", href: "#how" },
  { label: "Location", href: "#location" },
  { label: "Get a quote", href: "#service-quote" },
];

