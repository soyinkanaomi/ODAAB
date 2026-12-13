import { ArrowUpRight, HardHat, PackageCheck, Truck } from "lucide-react";
import { waLink } from "../config";

const POINTS = [
  {
    n: "01",
    icon: Truck,
    title: "Local delivery",
    text: "We deliver within Lagos. Your delivery fee depends on your location and the quantity of materials ordered.",
  },
  {
    n: "02",
    icon: HardHat,
    title: "Build & renovate",
    text: "Beyond supplying materials, we also handle building and renovation work, both interior and exterior.",
  },
  {
    n: "03",
    icon: PackageCheck,
    title: "Ready when you are",
    text: "Send us your material list. We'll confirm availability, price, quantity and delivery details before payment.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-16 bg-[#F7F6F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="grid gap-8 border-b border-[#0F1551]/15 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div data-reveal-item>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E4002B]">
              <span className="h-px w-9 bg-[#E4002B]" />
              The ODAAB difference
            </p>

            <h2 className="mt-7 max-w-3xl text-4xl font-black leading-[1.02] tracking-tight text-[#0F1551] sm:text-5xl lg:text-6xl">
              More than materials.
              <br />
              <span className="font-serif font-normal italic text-[#E4002B]">
                A better way to build.
              </span>
            </h2>
          </div>

          <div data-reveal-item className="lg:pl-10">
            <p className="max-w-md text-sm leading-8 text-[#0F1551]/65">
              Every project deserves dependable materials, practical support and
              a supply process that makes things easier from the first enquiry
              to delivery.
            </p>

            <a
              href={waLink(
                "Hello ODAAB, I'd like to talk to your team about my project.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3 border-b border-[#E4002B]/40 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F1551] transition-colors hover:text-[#E4002B]"
            >
              Talk to our team
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Features */}
        <div data-reveal-stagger className="grid gap-0 pt-8 md:grid-cols-3">
          {POINTS.map(({ n, icon: Icon, title, text }, index) => (
            <article
              key={n}
              className={`py-9 md:px-8 md:py-10 ${
                index === 0 ? "md:pl-0" : "md:border-l md:border-[#0F1551]/15"
              } ${
                index !== 2 ? "border-b border-[#0F1551]/15 md:border-b-0" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-4xl italic text-[#E4002B]">
                  {n}
                </span>

                <Icon
                  size={25}
                  strokeWidth={1.3}
                  className="text-[#0F1551]/65"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-12 text-xl font-bold tracking-tight text-[#0F1551] sm:text-2xl">
                {title}
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-7 text-[#0F1551]/60">
                {text}
              </p>

              <div className="mt-8 h-px w-10 bg-[#E4002B] transition-all duration-500 hover:w-16" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
