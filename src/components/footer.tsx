import { CONFIG, MAPS_LINK, waLink } from "../config";
import logo from "../assets/odaab-logo-light.png";

const LINKS = [
  { label: "Materials", href: "#stock" },
  { label: "Our story", href: "#story" },
  { label: "How it works", href: "#how" },
  { label: "Get a quote", href: "#service-quote" },
  { label: "Contact", href: "#location" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[3rem] bg-[#10164F] pb-10 pt-16 text-white lg:rounded-t-[4rem] lg:pt-20">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-28 h-[26rem] w-[26rem] rounded-full border-[56px] border-[#E4002B]/20"
      />

      <div
        data-reveal-stagger
        className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr_1fr]"
      >
        <div>
          <img
            src={logo}
            alt="ODAAB Business Ventures"
            className="h-11 w-auto sm:h-12"
          />
          <p className="mt-6 max-w-sm leading-relaxed text-[#B9BCDD]">
            Building materials and construction services for interior and
            exterior projects within Lagos.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFB5B0]">
            Explore
          </p>
          <ul className="mt-6 space-y-3 font-semibold">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[#C9CCE8] transition hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFB5B0]">
            Contact
          </p>
          <ul className="mt-6 space-y-3 text-[#C9CCE8]">
            <li>
              <a
                href={waLink("Hello ODAAB, I have a question.")}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                WhatsApp: {CONFIG.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONFIG.email}`}
                className="transition hover:text-white"
              >
                Email the team
              </a>
            </li>
            <li>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Open Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        data-reveal-item
        className="relative mx-auto mt-14 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 pt-6 text-xs"
      >
        <p className="text-[#9A9DC4]">
          © {new Date().getFullYear()} ODAAB Business Ventures. Built for
          Badagry.
        </p>
        <p className="font-bold text-[#C9CCE8]">
          Bundle · Retail · Local delivery
        </p>
      </div>
    </footer>
  );
}
