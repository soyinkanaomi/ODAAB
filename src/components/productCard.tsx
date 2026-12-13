import { useEffect, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { imageFor } from "../data/Products";
import type { Product } from "../data/Products";

const FIELD =
  "w-full rounded-lg border border-[#DCDCEC] bg-white px-3 py-2 text-sm text-[#12123A] placeholder:text-[#8A8CA5] focus:border-[#8E1BC4] focus:outline-none focus:ring-2 focus:ring-[#8E1BC4]/30";

const STEP =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCDCEC] bg-white text-[#14145F] transition hover:border-[#E4002B] hover:text-[#E4002B]";

type Props = {
  product: Product;
  inNote: number; // how many lines of this product are on the note
  onAdd: (variant: string, unit: string, qty: number) => void;
};

export default function ProductCard({ product, inNote, onAdd }: Props) {
  const [variant, setVariant] = useState("");
  const [unit, setUnit] = useState(product.units[0]);
  const [qty, setQty] = useState(1);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(false), 1500);
    return () => window.clearTimeout(t);
  }, [flash]);

  const opts = product.options;
  const needsChoice = Boolean(opts) && variant === "";
  const singleUnit = product.units.length === 1;

  const add = () => {
    if (needsChoice || qty < 1) return;
    onAdd(variant.trim(), unit, qty);
    setVariant("");
    setQty(1);
    setFlash(true);
  };

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
        inNote > 0
          ? "border-[#E4002B] ring-1 ring-[#E4002B]/30"
          : "border-[#E4E4F0]"
      }`}
    >
      <div className="aspect-[4/3] bg-gradient-to-br from-[#14145F] to-[#8E1BC4]">
        <img
          src={imageFor(product)}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-extrabold text-[#14145F]">
            {product.name}
          </h3>
          <span className="shrink-0 rounded-full bg-[#ECECF7] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#14145F]">
            Retail ready
          </span>
        </div>

        <p className="text-sm text-[#5A5C78]">{product.blurb}</p>

        <p className="rounded-lg bg-[#F1F1F8] px-3 py-2 text-xs font-semibold text-[#5A5C78]">
          Market price. We confirm it on WhatsApp.
        </p>

        <div className="mt-auto space-y-3">
          {inNote > 0 && (
            <p className="text-xs font-bold text-[#E4002B]">
              {inNote} on your note
            </p>
          )}

          {opts && (
            <select
              value={variant}
              onChange={(e) => setVariant(e.target.value)}
              aria-label={`${opts.label} for ${product.name}`}
              className={FIELD}
            >
              <option value="">{`Choose ${opts.label.toLowerCase()}`}</option>
              {opts.values.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          )}

          <div className="flex items-center gap-2">
            {singleUnit ? (
              <span className="rounded-lg border border-[#DCDCEC] bg-[#F1F1F8] px-3 py-2 text-sm font-semibold text-[#5A5C78]">
                {product.units[0]}
              </span>
            ) : (
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                aria-label={`Unit for ${product.name}`}
                className={`${FIELD} !w-auto`}
              >
                {product.units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              className={STEP}
              aria-label={`Less ${product.name}`}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <Minus size={18} aria-hidden="true" />
            </button>
            <input
              type="number"
              min={1}
              inputMode="numeric"
              value={qty}
              onChange={(e) =>
                setQty(Math.max(1, Number.parseInt(e.target.value, 10) || 1))
              }
              aria-label={`Quantity of ${product.name}`}
              className={`${FIELD} !w-16 text-center`}
            />
            <button
              type="button"
              className={STEP}
              aria-label={`More ${product.name}`}
              onClick={() => setQty((q) => q + 1)}
            >
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={add}
            disabled={needsChoice}
            title={needsChoice ? `Choose ${opts?.label.toLowerCase()} first` : undefined}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E4002B] px-4 py-3 font-bold text-white transition hover:bg-[#c40025] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {flash ? (
              <>
                <Check size={18} aria-hidden="true" />
                Added to note
              </>
            ) : (
              <>
                <Plus size={18} aria-hidden="true" />
                Add to quote
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}