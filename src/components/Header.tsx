import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { NAV_LINKS, waLink } from "../config";
import logo from "../assets/odaab-logo.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...NAV_LINKS.map((l) => l.href.slice(1))];

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 border-b bg-white transition-colors duration-300 ${
        scrolled ? "border-[#E8E6E0]" : "border-transparent"
      }`}
    >
      <div className="bg-[#0B0B3E] px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-white sm:text-xs sm:tracking-[0.25em]">
        <span className="hidden sm:inline">
          Building better in Badagry, one project at a time
        </span>

        <span className="mx-3 hidden sm:inline" aria-hidden="true">
          ·
        </span>

        <span>Delivery within Lagos only</span>
      </div>

      <div className="mx-auto max-w-7xl px-3 py-2.5 sm:px-6">
        <header
          className={`rounded-[2rem] border border-[#E8E6E0] bg-white transition-shadow duration-300 ${
            scrolled ? "shadow-lg shadow-[#14145F]/10" : "shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-7">
            <a
              href="#home"
              className="flex shrink-0 items-center"
              aria-label="ODAAB Business Ventures home"
            >
              <img
                src={logo}
                alt="ODAAB Business Ventures"
                className="h-10 w-auto sm:h-12"
              />
            </a>

            <nav
              className="hidden items-center gap-8 font-semibold lg:flex"
              aria-label="Main"
            >
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href.slice(1);

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-1 transition-colors hover:text-[#14145F] ${
                      isActive ? "text-[#14145F]" : "text-[#4A4C6A]"
                    }`}
                  >
                    {link.label}

                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full bg-[#E4002B] transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {/* Desktop WhatsApp button only */}
              <a
                href={waLink("Hello ODAAB, I'd like to get a quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#E4002B] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#E4002B]/25 transition hover:bg-[#c40025] active:scale-95"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp us
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="rounded-full p-2 text-[#14145F] transition hover:bg-[#F7F6F2] lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
              >
                {menuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav
              id="mobile-nav"
              className="border-t border-[#E8E6E0] px-5 pb-4 pt-2 font-semibold lg:hidden"
              aria-label="Mobile"
            >
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href.slice(1);

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`block border-l-2 py-3 pl-4 ${
                      isActive
                        ? "border-[#E4002B] text-[#14145F]"
                        : "border-transparent text-[#4A4C6A]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          )}
        </header>
      </div>
    </div>
  );
}
