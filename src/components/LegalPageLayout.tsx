import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-navy-950 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">
              EXS Finance Solutions
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-navy-300">Last updated: {lastUpdated}</p>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="mb-10 rounded-xl border border-brand-200 bg-brand-50 p-5 text-sm leading-relaxed text-navy-700">
              This page is a general template provided for informational purposes
              and does not constitute legal advice. We recommend having an
              attorney review this policy before relying on it for legal
              compliance.
            </div>
            <div className="space-y-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-950 [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-navy-700 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-navy-700 [&_li]:leading-relaxed">
              {children}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
