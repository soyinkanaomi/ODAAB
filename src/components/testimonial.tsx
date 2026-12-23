import { Quote, Star, ArrowUpRight } from "lucide-react";
import { useReveal } from "../hooks/reveal";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  area: string;
  rating?: number;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Your reliability and consistent support have made working with you a great experience. Thank you for always delivering.",
    name: "Ayelabola Furniture",
    role: "Furniture Business Owner",
    area: "Lagos",
    rating: 5,
  },
];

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
  const initials = testimonial.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <figcaption
      className={`flex items-center gap-4 border-t pt-5 ${
        featured ? "border-white/15" : "border-[#0F1551]/10"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
          featured ? "bg-[#FFB5B0] text-[#0F1551]" : "bg-[#0F1551] text-white"
        }`}
      >
        {initials}
      </span>

      <span>
        <span
          className={`block text-sm font-bold ${
            featured ? "text-white" : "text-[#0F1551]"
          }`}
        >
          {testimonial.name}
        </span>

        <span
          className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] ${
            featured ? "text-white/50" : "text-[#0F1551]/45"
          }`}
        >
          {testimonial.role}
          <span className="mx-1 text-[#E4002B]">/</span>
          {testimonial.area}
        </span>
      </span>
    </figcaption>
  );
}

export default function Testimonials() {
  const hasReviews = TESTIMONIALS.length > 0;

  useReveal();

  return (
    <section
      id="reviews"
      className="scroll-mt-16 overflow-hidden bg-[#F7F6F2] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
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
            supply. Every project is an opportunity to earn trust.
          </p>
        </div>

        {hasReviews ? (
          <div className="mt-10 grid gap-5 lg:grid-cols-5">
            {TESTIMONIALS.map((testimonial, index) => (
              <figure
                key={`${testimonial.name}-${index}`}
                data-reveal-item
                className={`flex min-h-[300px] flex-col justify-between p-8 ${
                  index === 0
                    ? "bg-[#0F1551] text-white lg:col-span-3"
                    : "border border-[#0F1551]/10 bg-white lg:col-span-2"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    {testimonial.rating && (
                      <Stars rating={testimonial.rating} />
                    )}
                    <Quote
                      size={30}
                      aria-hidden="true"
                      className={
                        index === 0 ? "text-[#FFB5B0]" : "text-[#E4002B]"
                      }
                    />
                  </div>

                  <blockquote
                    className={`mt-8 font-serif leading-relaxed ${
                      index === 0
                        ? "text-2xl sm:text-3xl"
                        : "text-xl text-[#0F1551]"
                    }`}
                  >
                    “{testimonial.quote}”
                  </blockquote>
                </div>

                <div className="mt-8">
                  <Author testimonial={testimonial} featured={index === 0} />
                </div>
              </figure>
            ))}
          </div>
        ) : (
          <div
            data-reveal-item
            className="mt-10 rounded-3xl border border-[#0F1551]/10 bg-white px-7 py-12 text-center sm:px-12"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFB5B0]/30 text-[#E4002B]">
              <Quote size={26} />
            </div>

            <h3 className="mt-6 text-xl font-bold text-[#0F1551] sm:text-2xl">
              Your experience matters to us.
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#0F1551]/60">
              We look forward to sharing genuine experiences from our customers
              and the projects we've helped bring to life.
            </p>
          </div>
        )}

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
