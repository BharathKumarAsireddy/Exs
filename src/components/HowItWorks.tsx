"use client";

import { motion } from "motion/react";
import { PROCESS_STEPS } from "@/lib/data";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            A simple path to organized books
          </h2>
        </Reveal>

        <StaggerGroup className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-navy-100 lg:block"
          />
          {PROCESS_STEPS.map((step, i) => (
            <StaggerItem key={step.title} className="relative flex flex-col items-start">
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.08 }}
                className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 font-display text-lg font-bold text-brand-300 shadow-md shadow-navy-900/10"
              >
                {String(i + 1).padStart(2, "0")}
              </motion.div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy-950">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
