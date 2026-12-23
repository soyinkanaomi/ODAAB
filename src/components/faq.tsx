import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { waLink } from "../config";

const QUESTIONS = [
  {
    q: "How do I get a price?",
    a: "Send us your material list through the quote form or WhatsApp. Prices follow the market, so we'll confirm the current price and total with you before you pay.",
  },
  {
    q: "Do you sell in small quantities or only in bulk?",
    a: "We cater to both retail and bulk orders. Cement is sold per bag, blocks per piece, and other materials according to their available buying units. Tell us what you need and we'll confirm.",
  },
  {
    q: "Do you handle building and renovation work?",
    a: "Yes. Alongside supplying building materials, we also undertake building and renovation work, including interior and exterior projects.",
  },
  {
    q: "Is there a minimum order?",
    a: "This depends on the materials, quantity and delivery location. Send us your requirements and we'll let you know what is possible.",
  },
  {
    q: "Which areas do you deliver to?",
    a: "We deliver within Lagos State only. This includes areas along the Badagry–Lagos Expressway, parts of the Mainland and the Island. Delivery charges depend on your location and order quantity.",
  },
  {
    q: "How do I make payment?",
    a: "We confirm the material prices, quantities and delivery fee with you on WhatsApp first. Payment is by bank transfer after the details have been agreed.",
  },
  {
    q: "Can I visit the yard?",
    a: "Yes. Our yard is in Aradagun, Badagry, opposite Skyline Furniture House. Please call ahead to confirm opening hours before visiting.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-16 bg-[#F7F6F2] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          {" "}
          <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E4002B]">
            <span className="h-px w-9 bg-[#E4002B]" />
            Good to know
          </p>
          <h2 className="mt-7 max-w-md text-5xl font-black leading-[1.02] tracking-tight text-[#0F1551] sm:text-6xl">
            Questions,
            <br />
            <span className="font-serif font-normal italic text-[#E4002B]">
              answered.
            </span>
          </h2>
          <p className="mt-7 max-w-sm text-sm leading-8 text-[#0F1551]/65">
            From material prices to delivery around Lagos, here's what you might
            want to know before getting started with ODAAB.
          </p>
          <a
            href={waLink("Hello ODAAB, I have a question about your services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#0F1551] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#E4002B] hover:shadow-lg hover:shadow-[#E4002B]/20"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Ask us on WhatsApp
          </a>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0F1551]/35">
            ODAAB Business Ventures · Lagos
          </p>
        </div>

        <div className="border-t border-[#0F1551]/20">
          {" "}
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;

            return (
              <article
                key={item.q}
                className={`border-b border-[#0F1551]/20 transition-colors duration-300 ${
                  isOpen ? "bg-white/70" : ""
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center gap-4 rounded-2xl px-4 py-6 text-left transition-colors duration-300 hover:bg-white/60 sm:px-6 sm:py-7"
                  >
                    <span className="w-8 shrink-0 font-serif text-sm italic text-[#E4002B]">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 text-base font-bold leading-snug text-[#0F1551] sm:text-lg">
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? "border-[#E4002B] bg-[#E4002B] text-white"
                          : "border-[#0F1551]/20 text-[#0F1551]"
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p
                      className={`max-w-2xl pb-7 pl-16 pr-6 text-sm leading-8 text-[#0F1551]/75 sm:pl-20 ${
                        isOpen ? "visible" : "invisible"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
