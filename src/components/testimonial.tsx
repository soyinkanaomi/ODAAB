import { Quote, Star, ArrowUpRight } from "lucide-react";

type Testimonial = {
  quote: string;
  name?: string;
  role: string;
  area: string;
  rating?: number;
};

const TESTIMONIALS: Testimonial[] = [];

const PREVIEW: Testimonial[] = [
  {
    quote: "A real customer's words will appear here, shown large.",
    name: "Customer name",
    role: "Customer type",
    area: "Area",
    rating: 5,
  },
  {
    quote: "A second real review will appear here.",
    name: "Customer name",
    role: "Customer type",
    area: "Area",
    rating: 5,
  },
  {
    quote: "A third real review will appear here.",
    name: "Customer name",
    role: "Customer type",
    area: "Area",
    rating: 5,
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-1 text-[#E4002B]"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={13}
          aria-hidden="true"
          className={i < rating ? "fill-current" : "opacity-20"}
        />
      ))}
    </div>
  );
}

function Author({
  testimonial,
  featured = false,
}: {
  testimonial: Testimonial;
  featured?: boolean;
}) {
  return (
    <figcaption
      className={`flex items-center gap-4 border-t pt-5 ${
        featured ? "border-white/15" : "border-[#0F1551]/10"
      }`}
    >
      {testimonial.name && (
        <span
          aria-hidden="true"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            featured ? "bg-[#FFB5B0] text-[#0F1551]" : "bg-[#0F1551] text-white"
          }`}
        >
          {initials(testimonial.name)}
        </span>
      )}

      <span>
        {testimonial.name && (
          <span
            className={`block text-sm font-bold ${
              featured ? "text-white" : "text-[#0F1551]"
            }`}
          >
            {testimonial.name}
          </span>
        )}

        <span
          className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] ${
            featured ? "text-white/50" : "text-[#0F1551]/45"
          }`}
        >
          {testimonial.role} <span className="mx-1 text-[#E4002B]">/</span>{" "}
          {testimonial.area}
        </span>
      </span>
    </figcaption>
  );
}

export default function Testimonials() {
  const isPreview = TESTIMONIALS.length === 0;
  const items = isPreview ? (import.meta.env.DEV ? PREVIEW : []) : TESTIMONIALS;

  if (items.length === 0) return null;

  const [featured, ...rest] = items;

  return (
    <section
      id="reviews"
      className="scroll-mt-16 overflow-hidden bg-[#F7F6F2] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section heading */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#0F1551]/10 pb-10 lg:flex-row lg:items-end">
          <div data-reveal-item>
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E4002B]">
              <span className="h-px w-9 bg-[#E4002B]" />
              Client experiences
            </p>

            <h2 className="mt-6 max-w-3xl text-4xl font-black leading-[1.04] tracking-tight text-[#0F1551] sm:text-5xl lg:text-6xl">
              Good work is
              <br />
              <span className="font-serif font-normal italic text-[#E4002B]">
                remembered.
              </span>
            </h2>
          </div>

          <p
            data-reveal-item
            className="max-w-xs text-sm leading-7 text-[#0F1551]/60"
          >
            The relationships we build matter just as much as the materials we
            supply. Here's what our customers have to say.
          </p>
        </div>

        {isPreview && (
          <p
            data-reveal-item
            className="mt-6 inline-flex items-center gap-2 border border-[#E4002B]/20 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-[#E4002B]"
          >
            Preview content · Replace with real reviews
          </p>
        )}

        {/* Reviews */}
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          {/* Featured review */}
          <figure
            data-reveal-item
            className="relative flex min-h-[410px] flex-col overflow-hidden bg-[#0F1551] p-8 text-white sm:p-10 lg:col-span-3"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-[#FFB5B0]/15"
            />

            <div className="relative flex flex-1 flex-col">
              <div className="flex items-center justify-between">
                {featured.rating && <Stars rating={featured.rating} />}
                <Quote
                  size={42}
                  strokeWidth={1}
                  className="text-[#FFB5B0]/60"
                  aria-hidden="true"
                />
              </div>

              <blockquote className="my-auto py-12 font-serif text-2xl leading-relaxed sm:text-3xl lg:text-4xl">
                “{featured.quote}”
              </blockquote>

              <Author testimonial={featured} featured />
            </div>
          </figure>

          {/* Supporting reviews */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            {rest.map((testimonial, index) => (
              <figure
                key={`${testimonial.name ?? "review"}-${index}`}
                data-reveal-item
                className="flex flex-1 flex-col justify-between border border-[#0F1551]/10 bg-white p-7 transition-colors duration-300 hover:border-[#E4002B]/40 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    {testimonial.rating && (
                      <Stars rating={testimonial.rating} />
                    )}
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#0F1551]/30">
                      0{index + 2}
                    </span>
                  </div>

                  <blockquote className="mt-7 font-serif text-xl leading-relaxed text-[#0F1551] sm:text-2xl">
                    “{testimonial.quote}”
                  </blockquote>
                </div>

                <div className="mt-8">
                  <Author testimonial={testimonial} />
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* Bottom link */}
        <div
          data-reveal-item
          className="mt-10 flex flex-col justify-between gap-5 border-t border-[#0F1551]/10 pt-7 sm:flex-row sm:items-center"
        >
          <p className="text-xs text-[#0F1551]/50">
            Every project is an opportunity to earn trust.
          </p>

          <a
            href="#service-quote"
            className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F1551] transition-colors hover:text-[#E4002B]"
          >
            Start your project
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0F1551]/20 transition-all group-hover:border-[#E4002B] group-hover:bg-[#E4002B] group-hover:text-white">
              <ArrowUpRight size={15} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
