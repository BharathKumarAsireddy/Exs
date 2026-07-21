"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, PhoneCall, ShieldCheck, Languages, MapPin } from "lucide-react";
import { HERO, CONTACT } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const HERO_SLIDES = [
  {
    src: "/images/hero/consultation.jpg",
    alt: "Advisor walking a business owner through their financials",
  },
  {
    src: "/images/hero/trading-screen.jpg",
    alt: "Live market and trading data on screen",
  },
  {
    src: "/images/hero/business-news.jpg",
    alt: "Business professional reading financial news",
  },
];

const SLIDE_DURATION = 6000;

function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % HERO_SLIDES.length),
      SLIDE_DURATION
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
          animate={reduceMotion ? { opacity: 1 } : { x: "0%" }}
          exit={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_SLIDES[index].src}
            alt={HERO_SLIDES[index].alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-2">
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-brand-400" : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-950 pt-40 pb-28 lg:pt-48 lg:pb-36"
    >
      <HeroSlideshow />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/40 to-navy-950/75"
      />
      <div
        aria-hidden
        className="animate-float-a pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-brand-500/20 blur-[140px]"
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }}
        className="relative mx-auto flex max-w-7xl flex-col items-center px-6 text-center lg:px-8"
      >
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-950/40 px-4 py-1.5 text-sm font-medium text-brand-200 backdrop-blur-sm"
        >
          <MapPin className="h-4 w-4" />
          Proudly serving businesses across South Florida
        </motion.div>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white [text-shadow:0_4px_28px_rgb(0_0_0_/_55%)] sm:text-5xl lg:text-6xl"
        >
          {HERO.headline}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-white [text-shadow:0_2px_16px_rgb(0_0_0_/_60%)] sm:text-xl"
        >
          {HERO.subheadline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <motion.a
            href="/#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-base font-semibold text-navy-950 shadow-lg shadow-brand-500/25 transition-colors hover:bg-brand-400"
          >
            Book a Discovery Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            href={CONTACT.phoneHref}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            <PhoneCall className="h-4 w-4" />
            {CONTACT.phone}
          </motion.a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-white [text-shadow:0_2px_12px_rgb(0_0_0_/_60%)]"
        >
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-400" />
            Monthly reconciliation you can trust
          </span>
          <span className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-brand-400" />
            English &amp; Spanish support
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-400" />
            Boynton Beach, FL
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
