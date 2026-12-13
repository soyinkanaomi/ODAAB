import { useState } from "react";
import { MapPin, MessageCircle, Scale, ShieldCheck } from "lucide-react";import { waLink } from "../config";


const ZONES: { name: string; base?: number }[] = [
  { name: "Badagry and Aradagun" },
  { name: "Ojo, Festac and Amuwo-Odofin" },
  { name: "Mile 2, Apapa and Surulere" },
  { name: "Ikeja, Yaba and the rest of the Mainland" },
  { name: "Ikorodu and Ikotun" },
  { name: "Victoria Island, Lekki and Ajah" },
  { name: "Another part of Lagos" },
];


const LOADS: { label: string; factor: number }[] = [
  { label: "Small load", factor: 1 },
  { label: "Half truck", factor: 1.8 },
  { label: "Full truck", factor: 2.8 },
];

const FIELD =
  "w-full rounded-lg border border-[#DCDCEC] bg-white px-3 py-3 text-[#12123A] placeholder:text-[#8A8CA5] focus:border-[#8E1BC4] focus:outline-none focus:ring-2 focus:ring-[#8E1BC4]/30";

const naira = (n: number) => "\u20A6" + n.toLocaleString("en-NG");

export default function DeliveryCalculator() {
  const [zone, setZone] = useState("");
  const [load, setLoad] = useState(LOADS[0].label);
  const [landmark, setLandmark] = useState("");

  const zoneInfo = ZONES.find((z) => z.name === zone);
  const factor = LOADS.find((l) => l.label === load)?.factor ?? 1;
  const estimate = zoneInfo?.base
    ? Math.round((zoneInfo.base * factor) / 500) * 500
    : null;

  const message = [
    "Hello ODAAB, I need delivery.",
    "",
    `Area: ${zone}`,
    ...(landmark.trim() ? [`Street or landmark: ${landmark.trim()}`] : []),
    `Order size: ${load}`,
    "",
    "Please confirm the delivery fee.",
  ].join("\n");

  return (
    <section id="delivery" className="scroll-mt-16 bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#E4002B]">
            Lagos delivery
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14145F] sm:text-6xl">
            Delivery areas
          </h2>
          <p className="mt-4 max-w-lg text-lg text-[#5A5C78]">
            We deliver within Lagos only. The delivery fee depends on your
            location and how much you are ordering. Tell us where you are and we
            confirm the exact fee with you on WhatsApp.
          </p>
          <ul className="mt-8 space-y-3 text-[#14145F]">
            {[
              { icon: MapPin, text: "Lagos only" },
              { icon: Scale, text: "Fee based on your location and quantity" },
              {
                icon: ShieldCheck,
                text: "Confirmed on WhatsApp before you pay",
              },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-semibold">
                <Icon size={18} className="text-[#E4002B]" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#8E1BC4] bg-[#F8F8FD] p-6 sm:p-8">
          <label
            htmlFor="dZone"
            className="text-sm font-semibold text-[#12123A]"
          >
            Delivery area
          </label>
          <select
            id="dZone"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className={`${FIELD} mt-1`}
          >
            <option value="">Select your area</option>
            {ZONES.map((z) => (
              <option key={z.name} value={z.name}>
                {z.name}
              </option>
            ))}
          </select>

          <label
            htmlFor="dLandmark"
            className="mt-4 block text-sm font-semibold text-[#12123A]"
          >
            Street or landmark (optional)
          </label>
          <input
            id="dLandmark"
            value={landmark}
            onChange={(e) => setLandmark(e.target.value)}
            placeholder="e.g. Near Ojo Barracks"
            className={`${FIELD} mt-1`}
          />

          <fieldset className="mt-4">
            <legend className="text-sm font-semibold text-[#12123A]">
              Size of your order
            </legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {LOADS.map((l) => (
                <button
                  key={l.label}
                  type="button"
                  aria-pressed={load === l.label}
                  onClick={() => setLoad(l.label)}
                  className={`rounded-lg border px-3 py-3 text-sm font-semibold transition ${
                    load === l.label
                      ? "border-[#E4002B] bg-white text-[#E4002B] ring-1 ring-[#E4002B]/30"
                      : "border-[#DCDCEC] bg-white text-[#14145F] hover:border-[#8E1BC4]"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 rounded-xl bg-white p-4">
            <p className="text-sm text-[#5A5C78]">Delivery fee</p>
            <p className="mt-1 text-2xl font-extrabold text-[#14145F]">
              {!zone
                ? "Choose your area"
                : estimate
                  ? `From ${naira(estimate)}`
                  : "Confirmed on WhatsApp"}
            </p>
            <p className="mt-1 text-xs text-[#5A5C78]">
              The exact fee is always confirmed with you before you pay.
            </p>
          </div>

          <a
            href={zone ? waLink(message) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!zone}
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E4002B] px-5 py-4 font-bold text-white transition hover:bg-[#c40025] ${
              zone ? "" : "pointer-events-none opacity-45"
            }`}
          >
            <MessageCircle size={20} aria-hidden="true" />
            Get delivery fee on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}