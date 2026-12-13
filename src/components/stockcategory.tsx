import { ChevronRight } from "lucide-react";

const CARDS = [
  {
    n: "01",
    title: "Cement & blocks",
    text: "Cement by the bag, plus 6 inch and 9 inch blocks for every build.",
    bg: "bg-[#E6E8FD]",
  },
  {
    n: "02",
    title: "Roofing",
    text: "Roofing sheets of any kind, aluminium zinc and galvanized zinc.",
    bg: "bg-[#FDEEE3]",
  },
  {
    n: "03",
    title: "Steel & mesh",
    text: "Steel rods in different sizes, wire mesh and wire nets.",
    bg: "bg-[#EDE3FB]",
  },
  {
    n: "04",
    title: "Boards & fittings",
    text: "Boards, screws, staple pins and angle brackets for fixing and finishing.",
    bg: "bg-[#E5F4EA]",
  },
  {
    n: "05",
    title: "Paint & finishing",
    text: "Interior and exterior paint and tiles for a clean finish.",
    bg: "bg-[#ECEFF4]",
  },
  {
    n: "06",
    title: "Tools",
    text: "Shovels, wheelbarrows, trowels, head pans and hammers for site work.",
    bg: "bg-[#FDF0D5]",
  },
];

export default function StockCategories() {
  return (
    <section id="stock" className="scroll-mt-16 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-reveal-item>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E4002B]">
              What we stock
            </p>

            <h2 className="mt-4 max-w-2xl text-5xl font-black leading-[0.98] tracking-tighter text-[#14145F] sm:text-6xl">
              Everything your next build or renovation needs.
            </h2>
          </div>

          <p data-reveal-item className="max-w-xs text-[#5A5C78]">
            Tell us what you are working on. We will help you make a smart,
            complete materials list.
          </p>
        </div>

        <ul
          data-reveal-stagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CARDS.map((c) => (
            <li key={c.n}>
              <a
                href="#service-quote"
                className={`group flex min-h-[14.5rem] flex-col justify-between rounded-[2rem] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${c.bg}`}
              >
                <span className="flex items-start justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#14145F]/45">
                    {c.n}
                  </span>

                  <ChevronRight
                    size={20}
                    aria-hidden="true"
                    className="text-[#14145F]/50 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>

                <span>
                  <span className="block text-2xl font-black tracking-tight text-[#14145F]">
                    {c.title}
                  </span>

                  <span className="mt-2 block text-sm leading-relaxed text-[#5A5C78]">
                    {c.text}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
