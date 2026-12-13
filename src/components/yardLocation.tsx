import { Clock, ExternalLink, MapPin, Phone, Truck } from "lucide-react";
import { CONFIG, DIRECTIONS_LINK, MAPS_LINK, MAP_EMBED_SRC } from "../config";

const HOURS = "";

const INFO = [
  {
    icon: MapPin,
    label: "Our address",
    text: CONFIG.address,
  },
  {
    icon: Clock,
    label: "Opening hours",
    text: HOURS || "Please call ahead to confirm opening hours.",
  },
  {
    icon: Truck,
    label: "Delivery coverage",
    text: "Within Lagos State only. Delivery fees depend on your location and order quantity.",
  },
];

export default function YardLocation() {
  return (
    <section id="location" className="scroll-mt-16 bg-[#F7F6F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section heading */}
        <div
          data-reveal-item
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E4002B]">
              <span className="h-px w-9 bg-[#E4002B]" />
              Find us
            </p>

            <h2 className="mt-7 max-w-3xl text-4xl font-black leading-[1.04] tracking-tight text-[#0F1551] sm:text-5xl lg:text-6xl">
              A place to start
              <br />
              <span className="font-serif font-normal italic text-[#E4002B]">
                your next project.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-[#0F1551]/60">
            Visit the ODAAB yard in Aradagun, Badagry, or contact our team
            before making the trip.
          </p>
        </div>

        {/* Map and information */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div
            data-reveal-item
            className="relative min-h-[25rem] overflow-hidden border border-[#0F1551]/10 bg-[#E8E5DC] sm:min-h-[34rem]"
          >
            <iframe
              title="Map showing the ODAAB yard in Aradagun, Badagry"
              src={MAP_EMBED_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />

            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-5 top-5 inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-bold text-[#0F1551] shadow-lg transition hover:bg-[#0F1551] hover:text-white"
            >
              Open in Maps
              <ExternalLink size={14} aria-hidden="true" />
            </a>

            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 bg-white/95 p-4 shadow-lg backdrop-blur sm:inset-x-6 sm:bottom-6 sm:max-w-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E4002B] text-white">
                <MapPin size={19} aria-hidden="true" />
              </span>

              <div>
                <p className="text-sm font-bold text-[#0F1551]">
                  ODAAB Business Ventures
                </p>
                <p className="mt-1 text-xs text-[#0F1551]/60">
                  Aradagun, Badagry, Lagos
                </p>
              </div>
            </div>
          </div>

          <div data-reveal-item className="flex flex-col justify-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#0F1551]/40">
              Visit our yard
            </p>

            <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0F1551] sm:text-4xl">
              Find us opposite Skyline Furniture House.
            </h3>

            <div className="mt-9 border-t border-[#0F1551]/15">
              {INFO.map(({ icon: Icon, label, text }) => (
                <div
                  key={label}
                  className="flex gap-5 border-b border-[#0F1551]/15 py-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0F1551]/15 text-[#E4002B]">
                    <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                  </span>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#0F1551]/45">
                      {label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#0F1551]/80">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:+${CONFIG.whatsapp}`}
                className="inline-flex items-center justify-center gap-3 bg-[#E4002B] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#0F1551]"
              >
                <Phone size={17} aria-hidden="true" />
                Call {CONFIG.phoneDisplay}
              </a>

              <a
                href={DIRECTIONS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-[#0F1551]/25 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#0F1551] transition hover:bg-[#0F1551] hover:text-white"
              >
                <MapPin size={17} aria-hidden="true" />
                Get directions
              </a>
            </div>

            <p className="mt-5 text-[10px] leading-6 text-[#0F1551]/45">
              Please confirm opening hours by phone before visiting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
