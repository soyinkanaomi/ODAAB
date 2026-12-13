import { ClipboardList } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/Products";
import type { Category } from "../data/Products";
import { useQuote } from "../context/quote";
import ProductCard from "../components/productCard";

type Props = {
  category: Category | "All";
  onCategory: (c: Category | "All") => void;
};

export default function ProductsSection({
  category,
  onCategory: setCategory,
}: Props) {
  const { items, addItem, setOpen } = useQuote();

  const visible = PRODUCTS.filter(
    (p) => category === "All" || p.category === category,
  );

  return (
    <section id="products" className="scroll-mt-16 bg-[#F8F8FD] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-[#E4002B]">
          Our materials
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14145F] sm:text-6xl">
          Per Bundle &amp; Retail
        </h2>
        <p className="mt-4 max-w-xl text-lg text-[#5A5C78]">
          Quality materials for projects of every scale, delivered directly to
          your site across Lagos.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Product categories"
          >
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  category === c
                    ? "border-[#14145F] bg-[#14145F] text-white"
                    : "border-[#DCDCEC] bg-white text-[#14145F] hover:border-[#8E1BC4]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#14145F] px-4 py-2 text-sm font-bold text-[#14145F] transition hover:bg-[#14145F] hover:text-white"
          >
            <ClipboardList size={18} aria-hidden="true" />
            Quotation note ({items.length})
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              inNote={items.filter((i) => i.key.startsWith(`${p.id}|`)).length}
              onAdd={(variant, unit, qty) => addItem(p, variant, unit, qty)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
