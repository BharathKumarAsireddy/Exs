import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/lib/data";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-navy-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Pricing
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Simple plans, tailored to your business
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Every business&rsquo;s books look different, so every quote does too.
            Book a discovery call and we&rsquo;ll recommend the right plan for
            where you are today.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <StaggerItem key={tier.name}>
              <div
                className={`flex h-full flex-col rounded-3xl p-8 transition-shadow duration-300 hover:shadow-lg ${
                  tier.highlighted
                    ? "relative border-2 border-brand-500 bg-white shadow-xl shadow-brand-500/10 lg:-translate-y-4"
                    : "border border-navy-100 bg-white shadow-sm shadow-navy-900/[0.02]"
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-4 py-1 text-xs font-bold uppercase tracking-wide text-navy-950">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-navy-950">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {tier.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-brand-600" />
                      <span className="text-navy-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/#contact"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    tier.highlighted
                      ? "bg-navy-950 text-white hover:bg-navy-900"
                      : "border border-navy-200 text-navy-900 hover:bg-navy-50"
                  }`}
                >
                  Get Your Custom Quote
                </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
