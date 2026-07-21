"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

type NavHeaderItem = {
  label: string;
  href: string;
};

type CursorPosition = {
  left: number;
  width: number;
  opacity: number;
};

export function NavHeader({
  items,
  activeHref,
  className,
}: {
  items: NavHeaderItem[];
  activeHref?: string | null;
  className?: string;
}) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [position, setPosition] = useState<CursorPosition>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const refs = useRef<Record<string, HTMLLIElement | null>>({});

  const highlighted = hoveredHref ?? activeHref ?? null;

  useEffect(() => {
    const el = highlighted ? refs.current[highlighted] : null;
    if (!el) {
      setPosition((pv) => ({ ...pv, opacity: 0 }));
      return;
    }
    setPosition({
      left: el.offsetLeft,
      width: el.getBoundingClientRect().width,
      opacity: 1,
    });
  }, [highlighted]);

  return (
    <ul
      className={`relative mx-auto flex w-fit items-center rounded-full border border-white/10 bg-navy-950 p-1 ${className ?? ""}`}
      onMouseLeave={() => setHoveredHref(null)}
    >
      <motion.li
        animate={position}
        transition={{ type: "spring", stiffness: 400, damping: 32 }}
        className="absolute z-0 h-9 rounded-full bg-brand-500"
      />
      {items.map((item) => {
        const isHighlighted = item.href === highlighted;
        return (
          <li
            key={item.href}
            ref={(el) => {
              refs.current[item.href] = el;
            }}
            onMouseEnter={() => setHoveredHref(item.href)}
            className="relative z-10"
          >
            <a
              href={item.href}
              className={`block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isHighlighted ? "text-navy-950" : "text-navy-200 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
