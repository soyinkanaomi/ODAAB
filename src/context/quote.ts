import { createContext, useContext } from "react";
import type { Product, QuoteItem } from "../data/Products";

export type QuoteContextValue = {
  items: QuoteItem[];
  count: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (
    product: Product,
    variant: string,
    unit: string,
    qty: number,
  ) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

export const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote(): QuoteContextValue {
  const ctx = useContext(QuoteContext);

  if (!ctx) {
    throw new Error("useQuote must be used inside <QuoteProvider>");
  }

  return ctx;
}
