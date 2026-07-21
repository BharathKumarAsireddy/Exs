import { INDUSTRIES } from "@/lib/data";
import { ICONS } from "@/lib/icons";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="bg-navy-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Who We Serve
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Built for businesses like yours
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Wherever you are in your journey, from your first hire to your fifth
            location, we tailor our service to how your business actually runs.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => {
            const Icon = ICONS[industry.icon];
            return (
              <StaggerItem
                key={industry.title}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-navy-100 bg-white px-4 py-8 text-center shadow-sm shadow-navy-900/[0.02] transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 transition-colors group-hover:bg-brand-500">
                  <Icon className="h-5 w-5 text-brand-300 transition-colors group-hover:text-navy-950" />
                </div>
                <span className="text-sm font-semibold text-navy-900">
                  {industry.title}
                </span>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
