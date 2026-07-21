import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceImage from "@/components/ServiceImage";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | EXS Finance Solutions`,
    description: service.longDescription,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = SERVICES.findIndex((s) => s.slug === slug);
  const service = SERVICES[index];

  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-navy-950 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy-300 hover:text-brand-300"
            >
              <ArrowLeft className="h-4 w-4" />
              All services
            </Link>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">
                  Services
                </span>
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
                  {service.longDescription}
                </p>
                <Link
                  href="/#contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-base font-semibold text-navy-950 shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5 hover:bg-brand-400"
                >
                  Book a Discovery Call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <ServiceImage
                icon={service.icon}
                title={service.title}
                image={service.image}
                index={index}
                className="aspect-[16/10] w-full rounded-2xl shadow-2xl shadow-black/20"
                iconClassName="h-24 w-24"
              />
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-navy-950">
              What&rsquo;s included
            </h2>
            <ul className="mt-8 space-y-4">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-50">
                    <Check className="h-4 w-4 text-brand-600" />
                  </span>
                  <span className="text-base leading-relaxed text-navy-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-navy-100 bg-navy-50 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-navy-950">
              Other services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((other) => {
                const otherIndex = SERVICES.findIndex(
                  (s) => s.slug === other.slug
                );
                return (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm shadow-navy-900/[0.02] transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    <ServiceImage
                      icon={other.icon}
                      title={other.title}
                      image={other.image}
                      index={otherIndex}
                      className="aspect-[16/10] w-full"
                      iconClassName="h-12 w-12"
                    />
                    <div className="p-6">
                      <h3 className="font-display text-base font-bold text-navy-950">
                        {other.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                        Learn more
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
