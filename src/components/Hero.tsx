import { ArrowUpRight, BookOpen, Package } from "lucide-react";

const TILES = [
  { n: "01", label: "Cement & blocks", href: "#stock-01" },
  { n: "02", label: "Roofing", href: "#stock-02" },
  { n: "03", label: "Steel & mesh", href: "#stock-03" },
  { n: "04", label: "Paint & finishing", href: "#stock-05" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#F7F6F2]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-[#E8E6E0] bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4002B]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#E4002B] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E4002B]" />
            </span>
            Materials &amp; construction · Badagry, Lagos
          </p>

          <h1 className="rise rise-1 mt-8 text-6xl font-black leading-[0.95] tracking-tighter text-[#14145F] sm:text-7xl lg:text-8xl">
            Build with
            <span className="block text-[#E4002B]">confidence.</span>
          </h1>

          <p className="rise rise-2 mt-8 max-w-xl text-lg leading-relaxed text-[#5A5C78]">
            Cement, blocks, rods, roofing, paint and tools, plus building and
            renovation work for beautiful interior and exterior spaces.
            Delivered across Lagos.
          </p>

          <div className="rise rise-3 mt-10 flex w-full rounded-full border border-[#E8E6E0] bg-white p-1.5 shadow-sm sm:inline-flex sm:w-auto">
            <a
              href="#stock"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#14145F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0B0B3E] active:scale-95 sm:flex-none sm:px-7 sm:py-3.5 sm:text-base"
            >
              Explore materials
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="hidden sm:block"
              />
            </a>
            <a
              href="#story"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-sm font-bold text-[#14145F] transition hover:bg-[#F7F6F2] active:scale-95 sm:flex-none sm:px-7 sm:py-3.5 sm:text-base"
            >
              Our story
              <BookOpen
                size={18}
                aria-hidden="true"
                className="hidden sm:block"
              />
            </a>
          </div>
        </div>

        <div className="rise rise-2 relative mx-auto w-full max-w-lg lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-8 h-28 w-28 rounded-full bg-[#E4002B]"
          />
          <div className="relative rounded-[2.5rem] bg-[#0B0B4A] p-4 shadow-2xl shadow-[#14145F]/30">
            <div className="relative flex min-h-[30rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1C2080] to-[#12125A] p-8">
              <div
                aria-hidden="true"
                className="absolute -right-20 top-24 h-80 w-80 rounded-full border-[44px] border-white/[0.06]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full border-[40px] border-[#E4002B]/30"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">
                    ODAAB Materials
                  </p>
                  <h2 className="mt-3 max-w-[15rem] text-3xl font-extrabold leading-tight text-white">
                    Materials that move projects forward.
                  </h2>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                  <Package size={20} aria-hidden="true" />
                </span>
              </div>

              <ul className="relative mt-16 grid grid-cols-2 gap-3">
                {TILES.map((t) => (
                  <li key={t.n}>
                    <a
                      href={t.href}
                      className="block rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:bg-white/10"
                    >
                      <span className="text-[11px] font-semibold text-white/50">
                        {t.n}
                      </span>
                      <span className="mt-2 block font-bold text-white">
                        {t.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
