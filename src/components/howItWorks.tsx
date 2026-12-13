const STEPS = [
  {
    n: "01",
    title: "Send your enquiry",
    text: "Share your material list through our quote form or contact us directly on WhatsApp.",
  },
  {
    n: "02",
    title: "Confirm the details",
    text: "We confirm availability, current prices, quantities, your location and delivery fee.",
  },
  {
    n: "03",
    title: "Receive your order",
    text: "Once the details and payment are confirmed, we arrange delivery to your location within Lagos.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-16 bg-[#0F1551] py-24 text-[#F7F6F2] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end">
          <div data-reveal-item>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFB5B0]">
              <span className="h-px w-9 bg-[#E4002B]" />A straightforward
              process
            </p>

            <h2 className="mt-7 max-w-2xl text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              From enquiry
              <br />
              <span className="font-serif font-normal italic text-[#FFB5B0]">
                to your site.
              </span>
            </h2>
          </div>

          <p
            data-reveal-item
            className="max-w-sm text-sm leading-7 text-white/60"
          >
            Getting the materials you need shouldn't be complicated. Here's how
            we make the process clear and convenient.
          </p>
        </div>

        <ol
          data-reveal-stagger
          className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8"
        >
          {STEPS.map((step, index) => (
            <li
              key={step.n}
              className={`relative ${
                index !== 2
                  ? "border-b border-white/15 pb-9 md:border-b-0 md:pb-0"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-5xl italic text-[#FFB5B0]">
                  {step.n}
                </span>

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
                  Step {step.n}
                </span>
              </div>

              <div className="mt-8 h-px w-full bg-white/15">
                <div className="h-px w-12 bg-[#E4002B]" />
              </div>

              <h3 className="mt-7 text-xl font-bold text-white sm:text-2xl">
                {step.title}
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div data-reveal-item className="mt-14 border-t border-white/15 pt-7">
          <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/40">
            ODAAB Business Ventures
            <span className="mx-3 text-[#E4002B]">/</span>
            Simple. Clear. Dependable.
          </p>
        </div>
      </div>
    </section>
  );
}
