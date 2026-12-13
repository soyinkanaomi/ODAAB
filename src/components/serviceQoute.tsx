import { useState } from "react";
import { Check, Mail, MessageCircle, Send } from "lucide-react";
import { CONFIG, waLink } from "../config";

const SIZES = [
  "Small (a repair or one room)",
  "Medium (a house or flat)",
  "Large (a big project)",
];

const POINTS = [
  "Retail and bulk material orders",
  "Building, renovation and finishing projects",
  "WhatsApp or email follow-up",
];

const ZONES: { group: string; places: string[] }[] = [
  {
    group: "Badagry axis",
    places: [
      "Badagry",
      "Aradagun",
      "Ajara",
      "Gbaji",
      "Topo",
      "Iworo",
      "Ilogbo",
    ],
  },
  {
    group: "Lagos-Badagry Expressway",
    places: [
      "Ojo",
      "Okokomaiko",
      "Iba",
      "Alaba",
      "Agboju",
      "Satellite Town",
      "Festac",
      "Amuwo-Odofin",
      "Mile 2",
      "Ajegunle",
      "Apapa",
      "Orile",
    ],
  },
  {
    group: "Mainland",
    places: [
      "Surulere",
      "Yaba",
      "Ebute Metta",
      "Mushin",
      "Oshodi",
      "Isolo",
      "Ikeja",
      "Maryland",
      "Ojodu",
      "Ogba",
      "Agege",
      "Ifako-Ijaiye",
      "Iyana-Ipaja",
      "Alimosho",
      "Ikotun",
      "Egbeda",
      "Idimu",
      "Ipaja",
      "Ejigbo",
      "Ketu",
      "Ojota",
      "Gbagada",
      "Shomolu",
      "Bariga",
      "Ilupeju",
      "Magodo",
    ],
  },
  {
    group: "Island",
    places: [
      "Lagos Island",
      "Victoria Island",
      "Ikoyi",
      "Lekki",
      "Ajah",
      "Sangotedo",
      "Ibeju-Lekki",
    ],
  },
  {
    group: "Ikorodu and Epe",
    places: ["Ikorodu", "Epe"],
  },
];

const FIELD =
  "mt-2 w-full rounded-none border border-[#0F1551]/15 bg-white px-4 py-4 text-sm text-[#0F1551] outline-none transition placeholder:text-[#0F1551]/35 focus:border-[#E4002B] focus:ring-2 focus:ring-[#E4002B]/10";

const LABEL =
  "block text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F1551]/75";

export default function ServiceQuote() {
  const [building, setBuilding] = useState("");
  const [size, setSize] = useState("");
  const [items, setItems] = useState("");
  const [qty, setQty] = useState("");
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [contact, setContact] = useState("");

  const ready = building.trim() !== "" && items.trim() !== "";

  const message = [
    "Hello ODAAB, I'd like a quotation.",
    "",
    `Project: ${building.trim()}`,
    size && `Project size: ${size}`,
    `Needed: ${items.trim()}`,
    qty.trim() && `Quantity / buying type: ${qty.trim()}`,
    area && `Delivery area: ${area}`,
    landmark.trim() && `Street or landmark: ${landmark.trim()}`,
    contact.trim() && `Contact: ${contact.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      id="service-quote"
      className="scroll-mt-16 bg-[#0F1551] py-24 text-[#F7F6F2] lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
      
        <div data-reveal-item className="lg:sticky lg:top-32 lg:self-start">
          {" "}
          <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFB5B0]">
            <span className="h-px w-9 bg-[#E4002B]" />
            Start your project
          </p>
          <h2 className="mt-8 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Let's get
            <br />
            your project
            <br />
            <span className="font-serif font-normal italic text-[#FFB5B0]">
              moving.
            </span>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-8 text-white/65">
            Tell us what you're building, renovating or planning to buy. Share
            your material list and delivery area, and our team will prepare a
            quotation for you.
          </p>
          <ul className="mt-9 space-y-5">
            {POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-4 text-sm text-white/80"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#FFB5B0]/40 text-[#FFB5B0]">
                  <Check size={14} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-12 border-t border-white/15 pt-7">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
              Prefer to email?
            </p>

            <a
              href={`mailto:${CONFIG.email}`}
              className="mt-3 inline-flex items-center gap-3 text-sm text-[#FFB5B0] transition hover:text-white"
            >
              <Mail size={17} aria-hidden="true" />
              {CONFIG.email}
            </a>
          </div>
          <p className="mt-12 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
            ODAAB Business Ventures · Lagos, Nigeria
          </p>
        </div>

        {/* Quote form */}
        <div className="bg-[#F7F6F2] p-6 text-[#0F1551] sm:p-9 lg:p-10">
          <div className="flex items-start gap-4 border-b border-[#0F1551]/15 pb-7">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E4002B] text-white">
              <MessageCircle size={21} aria-hidden="true" />
            </span>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E4002B]">
                Request a quotation
              </p>
              <h3 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">
                Tell us what you need.
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#0F1551]/55">
                Complete the details below. We'll prepare a message for
                WhatsApp.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-[1.3fr_1fr]">
            <div>
              <label htmlFor="qBuilding" className={LABEL}>
                What are you building or renovating? *
              </label>
              <input
                id="qBuilding"
                value={building}
                onChange={(e) => setBuilding(e.target.value)}
                placeholder="e.g. 3-bedroom renovation"
                className={FIELD}
              />
            </div>

            <div>
              <label htmlFor="qSize" className={LABEL}>
                Project size
              </label>
              <select
                id="qSize"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className={FIELD}
              >
                <option value="">Select size</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="qItems" className={LABEL}>
              What do you want to order? *
            </label>
            <textarea
              id="qItems"
              rows={4}
              value={items}
              onChange={(e) => setItems(e.target.value)}
              placeholder="e.g. cement, rods, roofing sheets, paint, or building and renovation work"
              className={`${FIELD} resize-y`}
            />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="qQty" className={LABEL}>
                Quantity / buying type
              </label>
              <input
                id="qQty"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="e.g. 20 bags / retail"
                className={FIELD}
              />
            </div>

            <div>
              <label htmlFor="qArea" className={LABEL}>
                Delivery area · Lagos only
              </label>
              <select
                id="qArea"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className={FIELD}
              >
                <option value="">Select your area</option>
                {ZONES.map((zone) => (
                  <optgroup key={zone.group} label={zone.group}>
                    {zone.places.map((place) => (
                      <option key={place} value={place}>
                        {place}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="Another part of Lagos">
                  Another part of Lagos
                </option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="qLandmark" className={LABEL}>
              Street or landmark (optional)
            </label>
            <input
              id="qLandmark"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Near Ojo Barracks gate"
              className={FIELD}
            />
          </div>

          <div className="mt-6">
            <label htmlFor="qContact" className={LABEL}>
              Your phone or email
            </label>
            <input
              id="qContact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="How should we reach you?"
              className={FIELD}
            />
          </div>

          <a
            href={ready ? waLink(message) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!ready}
            title={
              ready
                ? undefined
                : "Enter your project and the materials or services you need first."
            }
            className={`mt-8 inline-flex w-full items-center justify-center gap-3 px-6 py-5 text-xs font-bold uppercase tracking-[0.14em] text-white transition ${
              ready
                ? "bg-[#E4002B] hover:bg-[#0F1551]"
                : "pointer-events-none bg-[#0F1551]/35"
            }`}
          >
            <Send size={17} aria-hidden="true" />
            Prepare my WhatsApp quotation
          </a>

          <p className="mt-5 text-center text-[10px] leading-6 text-[#0F1551]/50">
            Your details will open in WhatsApp for you to send. We confirm
            prices, quantities and delivery fees before payment. Delivery is
            within Lagos only.
          </p>
        </div>
      </div>
    </section>
  );
}
