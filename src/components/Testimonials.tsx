import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.63h6.48a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.56-5.17 3.56-8.81z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.92l-3.88-3c-1.08.73-2.46 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.27v3.12A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.6H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.4l4-3.12z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.35.6 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.27 6.6l4 3.12C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

function TestimonialCard({
  name,
  meta,
  quote,
}: {
  name: string;
  meta: string;
  quote: string;
}) {
  return (
    <div className="flex h-full w-[360px] flex-none flex-col rounded-2xl border border-navy-100 bg-white p-8 shadow-sm shadow-navy-900/[0.02] sm:w-[400px]">
      <Quote className="h-8 w-8 flex-none text-brand-300" fill="currentColor" strokeWidth={0} />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">{quote}</p>
      <div className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-navy-950 font-display text-sm font-bold text-brand-300">
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <div>
          <div className="text-sm font-semibold text-navy-950">{name}</div>
          <div className="flex items-center gap-1.5 text-xs text-navy-500">
            <GoogleIcon />
            {meta}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const track = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="bg-navy-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Trusted by businesses across South Florida
          </h2>
          <p className="mt-4 flex items-center justify-center gap-2 text-lg leading-relaxed text-navy-600">
            <GoogleIcon />
            What our clients are saying on Google
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mt-16 marquee-fade overflow-hidden">
        <div className="animate-marquee flex w-max gap-6">
          {track.map((testimonial, i) => (
            <TestimonialCard key={`${testimonial.name}-${i}`} {...testimonial} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
