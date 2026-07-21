"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, CONTACT } from "@/lib/data";
import { NavHeader } from "@/components/ui/nav-header";
import { Logo } from "@/components/ui/logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(NAV_LINKS[0].href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS
      .map((link) => document.getElementById(link.href.replace("/#", "")))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const link = NAV_LINKS.find(
            (l) => l.href.replace("/#", "") === visible.target.id
          );
          if (link) setActiveHref(link.href);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-sm shadow-navy-900/5 backdrop-blur-md"
          : "bg-white/0"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <motion.a
          href="/#top"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="flex items-center"
        >
          <Logo theme={scrolled ? "onLight" : "onDark"} />
        </motion.a>

        <div className="hidden lg:flex">
          <NavHeader items={NAV_LINKS} activeHref={activeHref} />
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={CONTACT.phoneHref}
            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
              scrolled
                ? "text-navy-700 hover:text-navy-950"
                : "text-white/90 hover:text-white"
            }`}
          >
            <Phone className={`h-4 w-4 ${scrolled ? "text-brand-600" : "text-brand-400"}`} />
            {CONTACT.phone}
          </a>
          <motion.a
            href="/#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-navy-900/10 transition-colors hover:bg-navy-900"
          >
            Start Here
          </motion.a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden ${
            scrolled ? "text-navy-900" : "text-white"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-navy-100 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  className={`rounded-lg px-3 py-3 text-base font-medium hover:bg-navy-50 ${
                    activeHref === link.href
                      ? "text-brand-600"
                      : "text-navy-800"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-semibold text-navy-800 hover:bg-navy-50"
              >
                <Phone className="h-4 w-4 text-brand-600" />
                {CONTACT.phone}
              </a>
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-navy-950 px-5 py-3 text-center text-base font-semibold text-white"
              >
                Start Here
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
