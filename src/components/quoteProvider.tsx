import { useState } from "react";
import type { ReactNode } from "react";
import { QuoteContext } from "../context/quote";
import type { Product, QuoteItem } from "../data/Products";

export default function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [open, setOpen] = useState(false);

  const addItem = (p: Product, variant: string, unit: string, qty: number) => {
    const key = `${p.id}|${variant}|${unit}`;

    setItems((prev) =>
      prev.some((i) => i.key === key)
        ? prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
        : [...prev, { key, name: p.name, variant, unit, qty }],
    );
  };

  const setQty = (key: string, qty: number) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i)),
    );

  return (
    <QuoteContext.Provider
      value={{
        items,
        count: items.length,
        open,
        setOpen,
        addItem,
        setQty,
        clear: () => setItems([]),
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}
