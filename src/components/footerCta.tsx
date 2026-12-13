import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONFIG, MAPS_LINK, waLink } from "../config";

const HOURS = "";

const GRID_BG = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
  backgroundSize: "36px 36px",
};

export default function FooterCta() {
  return (
    <section className="bg-[#F7F6F2] pb-8 pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div
          data-reveal-stagger
          className="grid overflow-hidden rounded-[2.5rem] lg:grid-cols-[1.35fr_1fr]"
        >
          <div className="bg-[#E4002B] p-8 text-white sm:p-12">
            <h2 className="max-w-lg text-4xl font-black leading-[0.98] tracking-tighter sm:text-5xl">
              Ready to start your project?
            </h2>
            <p className="mt-4 max-w-md text-white/85">
              Send us your list and we will confirm the price, quantity and
              delivery with you.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <MapPin
                  size={22}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Aradagun, Badagry, Lagos</p>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/80 underline-offset-2 hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock
                  size={22}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="font-semibold">
                  {HOURS || "Call ahead to confirm opening hours"}
                </p>
              </div>
            </div>

            <a
              href={waLink(
                "Hello ODAAB, I'm ready to get a quote for my project.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#E4002B] transition hover:bg-white/90 active:scale-95"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Get a quote on WhatsApp
            </a>
          </div>

          <div
            style={GRID_BG}
            className="flex flex-col justify-center bg-[#10164F] p-8 sm:p-12"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">
              Need help now?
            </p>
            <a
              href={`tel:+${CONFIG.whatsapp}`}
              className="mt-3 inline-flex items-center gap-3 text-3xl font-black text-white sm:text-4xl"
            >
              <Phone size={28} aria-hidden="true" />
              {CONFIG.phoneDisplay}
            </a>
            <a
              href={`tel:+${CONFIG.whatsapp}`}
              className="mt-3 inline-flex items-center gap-3 text-3xl font-black text-white sm:text-4xl"
            >
              <Phone size={28} aria-hidden="true" />
              {CONFIG.phoneDisplay2}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
