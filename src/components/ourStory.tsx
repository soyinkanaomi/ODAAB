const STATS = [
  { n: "01", label: "Local expertise" },
  { n: "02", label: "Reliable supply" },
  { n: "03", label: "Your vision, built" },
];

export default function OurStory() {
  return (
    <section
      id="story"
      data-no-reveal
      className="scroll-mt-16 bg-[#F7F6F2] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div
        data-story-reveal
        className="relative mx-auto max-w-[1440px] overflow-hidden bg-[#0F1551] text-[#F7F6F2]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-[290px] w-[290px] rounded-full border border-[#FFB5B0]/10"
        />

        <div className="relative px-7 py-16 sm:px-12 sm:py-20 lg:px-24 lg:py-24">
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-10 bg-[#E4002B]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#FFB5B0]">
              Get to know us
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/40">
                Our story
              </p>

              <h2 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Building more than
                <span className="mt-2 block font-serif font-normal italic text-[#FFB5B0]">
                  spaces.
                </span>
                <span className="block">Creating possibilities.</span>
              </h2>

              <div className="mt-12 flex items-center gap-4">
                <span className="h-12 w-[2px] bg-[#E4002B]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
                    Based in
                  </p>
                  <p className="mt-1 text-sm font-medium tracking-wide text-white/85">
                    Aradagun, Badagry, Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:pt-10">
              <p className="text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
                ODAAB Business Ventures supplies the materials and does the
                building and renovation work for people who care how their space
                turns out. We bring together dependable materials, paint,
                practical tools and honest service so every interior and
                exterior project can be finished with confidence.
              </p>

              <p className="mt-7 text-base leading-8 text-white/55 sm:text-lg sm:leading-9">
                From one room to a big project site, we keep the process clear
                and easy. Share your list with us on WhatsApp, and we will
                confirm price, quantity and delivery before you pay.
              </p>

              <a
                href="#service-quote"
                className="group mt-10 flex w-fit items-center gap-5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#FFB5B0] transition-colors hover:text-white"
              >
                Work with us
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="mt-20 grid gap-8 sm:grid-cols-3 lg:mt-28 lg:gap-12">
            {STATS.map((stat) => (
              <div key={stat.n} className="flex items-center gap-5">
                <span className="font-serif text-5xl font-normal italic text-[#FFB5B0] sm:text-6xl">
                  {stat.n}
                </span>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 sm:text-xs">
                    {stat.label}
                  </p>
                  <span className="mt-2 block h-[2px] w-8 bg-[#E4002B]" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/35">
              ODAAB Business Ventures
            </span>

            <span className="font-serif text-sm italic tracking-wide text-[#FFB5B0]">
              Built on quality. Driven by purpose.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
