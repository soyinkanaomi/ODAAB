import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

// Each statement gets about 80% of a screen of scrolling.
// Lower this number to make the section shorter.
const SCROLL_PER_STATEMENT_SVH = 80;

const STATEMENTS = [
  {
    n: "01",
    before: "Everything your ",
    accent: "build",
    after: " needs.",
    caption:
      "Cement, blocks, rods, roofing, paint and tools, all from one yard in Aradagun, Badagry.",
  },
  {
    n: "02",
    before: "",
    accent: "Delivered",
    after: " across Lagos.",
    caption:
      "From our yard to your site. The fee depends on your location and quantity, and we confirm it with you before you pay.",
  },
  {
    n: "03",
    before: "Built with ",
    accent: "confidence",
    after: ".",
    caption:
      "We also carry out building and renovation work, interior and exterior, for projects of every size.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

// Words light up one by one as --q (progress through the current statement) grows
function Caption({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white sm:text-xl">
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block"
          style={
            {
              "--i": i,
              "--n": words.length,
              opacity:
                "clamp(0.2, calc(var(--q, 0) * var(--n) * 1.3 - var(--i)), 1)",
            } as CSSProperties
          }
        >
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}

function Title({ s }: { s: (typeof STATEMENTS)[number] }) {
  return (
    <>
      {s.before}
      <span className="text-[#FFB5B0]">{s.accent}</span>
      {s.after}
    </>
  );
}

export default function ScrollStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = sectionRef.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const p =
        distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      const scaled = p * STATEMENTS.length;
      const index = Math.min(STATEMENTS.length - 1, Math.floor(scaled));
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--q", Math.min(1, scaled - index).toFixed(4));
      setActive(index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  // Reduced motion: no pinning, everything visible and stacked
  if (reduced) {
    return (
      <section
        id="statement"
        data-no-reveal
        className="bg-[#05051C] py-24 text-white"
      >
        <div className="mx-auto max-w-5xl space-y-24 px-6 text-center">
          {STATEMENTS.map((s) => (
            <div key={s.n} className="flex flex-col items-center">
              <h2 className="text-5xl font-black leading-[0.95] tracking-tighter sm:text-7xl">
                <Title s={s} />
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white sm:text-xl">
                {s.caption}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="statement"
      data-no-reveal
      ref={sectionRef}
      className="relative bg-[#05051C] text-white"
      style={{
        height: `calc(100svh + ${STATEMENTS.length * SCROLL_PER_STATEMENT_SVH}svh)`,
      }}
    >
      {/* Screen readers get the full text, the animated layers are decoration */}
      <ul className="sr-only">
        {STATEMENTS.map((s) => (
          <li key={s.n}>
            <h2>
              <Title s={s} />
            </h2>
            <p>{s.caption}</p>
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="sticky top-0 h-[100svh] overflow-hidden"
      >
        <div
          className="absolute -right-40 top-1/4 h-[34rem] w-[34rem] rounded-full border-[60px] border-[#E4002B]/15 will-change-transform"
          style={{
            transform:
              "translateY(calc(var(--p, 0) * -160px)) scale(calc(1 + var(--p, 0) * 0.25))",
          }}
        />
        <div
          className="absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full border-[56px] border-white/[0.05] will-change-transform"
          style={{
            transform:
              "translateY(calc(var(--p, 0) * 120px)) scale(calc(1 + var(--p, 0) * 0.2))",
          }}
        />

        {STATEMENTS.map((s, i) => {
          const state = i === active ? "active" : i < active ? "past" : "next";
          return (
            <div
              key={s.n}
              // Finished statements stay fully lit while they fade out,
              // upcoming ones stay dim. Only the active one follows the scroll.
              style={
                state === "active"
                  ? undefined
                  : ({ "--q": state === "past" ? 1 : 0 } as CSSProperties)
              }
              className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                state === "active"
                  ? "translate-y-0 opacity-100"
                  : state === "past"
                    ? "-translate-y-10 opacity-0"
                    : "translate-y-10 opacity-0"
              }`}
            >
              <h2 className="max-w-5xl text-5xl font-black leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
                <Title s={s} />
              </h2>
              <Caption text={s.caption} />
            </div>
          );
        })}

        <div className="absolute inset-x-6 bottom-8 mx-auto flex max-w-7xl items-center gap-6">
          <p className="text-xs font-bold tracking-[0.3em] text-white/60">
            {pad(active + 1)} / {pad(STATEMENTS.length)}
          </p>
          <div className="h-px flex-1 bg-white/15">
            <div
              className="h-full origin-left bg-[#E4002B]"
              style={{ transform: "scaleX(var(--p, 0))" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
