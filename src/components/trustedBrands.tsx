import { ArrowUpRight } from "lucide-react";

const BRANDS = [
  { name: "DANGOTE", type: "Cement & Building Materials" },
  { name: "LAFARGE", type: "Cement Solutions" },
  { name: "BUA", type: "Cement & Construction" },
  { name: "PRINCESS", type: "Paint & Finishes" },
];

export default function TrustedBrands() {
  return (
    <section
      id="brands"
      className="relative overflow-hidden bg-[#F7F6F2] py-20 text-[#0F1551] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div data-reveal-item>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E4002B]">
              <span className="h-px w-9 bg-[#E4002B]" />
              Our Trusted Partners
            </p>

            <h2 className="mt-6 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Quality materials.
              <br />
              <span className="text-[#E4002B]">Trusted names.</span>
            </h2>
          </div>

          <p
            data-reveal-item
            className="max-w-sm text-sm leading-7 text-[#0F1551]/65"
          >
            We work with recognised manufacturers to provide dependable
            materials for building projects of every size.
          </p>
        </div>

        <div
          data-reveal-stagger
          className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BRANDS.map((brand, index) => (
            <div
              key={brand.name}
              className="group flex min-h-[170px] flex-col justify-between border border-[#0F1551]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E4002B]/50 hover:shadow-lg hover:shadow-[#0F1551]/5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#E4002B]">
                  0{index + 1}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-[#0F1551]/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E4002B]"
                />
              </div>

              <div>
                <h3 className="text-2xl font-black tracking-tight text-[#0F1551] sm:text-3xl">
                  {brand.name}
                </h3>
                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#0F1551]/50">
                  {brand.type}
                </p>
              </div>
            </div>
          ))}
        </div>

        <a
          data-reveal-item
          href="#service-quote"
          className="group mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#0F1551] transition-colors hover:text-[#E4002B]"
        >
          Looking for another brand?
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1551] text-white transition-colors group-hover:bg-[#E4002B]">
            <ArrowUpRight size={17} />
          </span>
        </a>
      </div>
    </section>
  );
}
