import { CheckCircle2 } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const POINTS = [
  "Based in Boynton Beach and proudly serving businesses across South Florida",
  "Bookkeeping built around financial insight, not just data entry",
  "Bilingual support available in English and Spanish",
  "One dedicated team for bookkeeping, payroll, tax filing, and CFO support",
];

const STATS = [
  { label: "Industries Served", value: 8, suffix: "+" },
  { label: "Core Services", value: 6, suffix: "" },
  { label: "Languages Supported", value: 2, suffix: "" },
  { label: "Onboarding Steps", value: 4, suffix: "" },
];

export default function About() {
  return (
    <section id="about" className="bg-navy-950 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal direction="right">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">
            About EXS Finance Solutions
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your books, finally working for you
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-200">
            EXS Finance Solutions LLC is a South Florida bookkeeping firm built on
            a simple idea: your financials should do more than sit in a
            spreadsheet. We turn everyday bookkeeping into the financial
            insight that helps you run, and grow, your business with
            confidence.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-brand-400" />
                <span className="text-navy-100">{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 gap-5">
          {STATS.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-sm transition-colors hover:border-brand-400/40"
            >
              <div className="font-display text-4xl font-extrabold text-brand-300">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-navy-300">
                {stat.label}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
