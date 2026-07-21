"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Phone, MapPin, ArrowRight, Check } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const business = form.get("business");
    const email = form.get("email");
    const message = form.get("message");

    const body = `Name: ${name}\nBusiness: ${business}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      "Discovery Call Request"
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 rounded-3xl bg-navy-950 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <Reveal direction="right">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">
              Start Here
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&rsquo;s get your books working for you
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-navy-200">
              Book a free discovery call and we&rsquo;ll map out a plan that
              fits your business.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-4 text-navy-100 transition-colors hover:text-brand-300"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/10">
                  <Phone className="h-4 w-4" />
                </span>
                {CONTACT.phone}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-4 text-navy-100 transition-colors hover:text-brand-300"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/10">
                  <Mail className="h-4 w-4" />
                </span>
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-navy-100 transition-colors hover:text-brand-300"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/10">
                  <MapPin className="h-4 w-4" />
                </span>
                {CONTACT.address}
              </a>
            </div>

            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${CONTACT.address} in Google Maps`}
              className="group relative mt-6 block overflow-hidden rounded-2xl border border-white/10"
            >
              <iframe
                src={CONTACT.mapsEmbedSrc}
                className="pointer-events-none h-56 w-full grayscale transition-all duration-300 group-hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="EXS Finance Solutions location"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-950 shadow-md">
                  <MapPin className="h-4 w-4 text-brand-600" />
                  Open in Google Maps
                </span>
              </div>
            </a>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="text-sm font-semibold text-navy-900">
                    Name
                  </label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="mt-2 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-sm text-navy-950 outline-none transition-shadow focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="text-sm font-semibold text-navy-900">
                    Business Name
                  </label>
                  <input
                    name="business"
                    type="text"
                    className="mt-2 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-sm text-navy-950 outline-none transition-shadow focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="Your Business LLC"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold text-navy-900">
                    Email
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="mt-2 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-sm text-navy-950 outline-none transition-shadow focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="jane@business.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold text-navy-900">
                    How can we help?
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="mt-2 w-full resize-none rounded-lg border border-navy-200 px-4 py-2.5 text-sm text-navy-950 outline-none transition-shadow focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="Tell us a bit about your business and where you need help."
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-brand-400"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={sent ? "sent" : "idle"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    {sent ? (
                      <>
                        Opening your email client...
                        <Check className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Book My Discovery Call
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
