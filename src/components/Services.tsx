import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { ICONS } from "@/lib/icons";
import ServiceImage from "@/components/ServiceImage";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

const HOVER_DIRECTIONS = [
  "-translate-y-full",
  "translate-x-full",
  "translate-y-full",
  "-translate-x-full",
];

export default function Services() {
  return (
    <section id="services" className="bg-navy-950 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">
            Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything your books need, in one place
          </h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            const hoverDirection = HOVER_DIRECTIONS[index % HOVER_DIRECTIONS.length];

            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative block h-60 rounded-2xl border border-white/10 p-2"
                >
                  <GlowingEffect
                    spread={40}
                    glow
                    disabled={false}
                    proximity={72}
                    inactiveZone={0.01}
                    borderWidth={2}
                  />
                  <div className="relative h-full overflow-hidden rounded-xl bg-white/[0.03]">
                    <div
                      aria-hidden
                      className={`absolute inset-0 transition-transform duration-500 ease-out ${hoverDirection} group-hover:translate-x-0 group-hover:translate-y-0`}
                    >
                      <ServiceImage
                        icon={service.icon}
                        title={service.title}
                        image={service.image}
                        index={index}
                        className="h-full w-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/50 to-navy-950/10" />
                    </div>

                    <div className="relative z-10 flex h-full flex-col p-6">
                      {Icon && (
                        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-navy-900/70 ring-1 ring-white/10">
                          <Icon className="h-5 w-5 text-brand-300" strokeWidth={1.75} />
                        </span>
                      )}
                      <h3 className="mt-4 font-display text-lg font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-300 transition-opacity duration-300 group-hover:opacity-0">
                        {service.description}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-brand-300">
                        Learn more
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
