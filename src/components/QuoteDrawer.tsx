import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useQuote } from "../context/quote";
import QuoteNote from "./quoteNote";

export default function QuoteDrawer() {
  const { open, setOpen, items, setQty, clear } = useQuote();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-[#0a0a3a]/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your quotation note"
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l-[6px] border-l-[#8E1BC4] bg-white shadow-2xl transition-[transform,visibility] duration-300 ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E4E4F0] px-6 pb-4 pt-[calc(env(safe-area-inset-top)+1rem)]">
          <h2 className="font-['Barlow_Condensed'] text-3xl font-bold text-[#14145F]">
            Your quotation note
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close quotation note"
            className="rounded-lg p-2 text-[#14145F] hover:bg-[#F1F1F8]"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-5">
          <QuoteNote items={items} onQty={setQty} onClear={clear} />
        </div>
      </aside>
    </>
  );
}
