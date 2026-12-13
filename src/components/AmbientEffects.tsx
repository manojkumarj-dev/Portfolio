"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

export function AmbientEffects() {
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Subtle 2px scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--accent-primary)]"
        style={{ scaleX }}
      />

      {/* Restrained Back to Top control */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        initial={false}
        animate={{
          opacity: showTop ? 1 : 0,
          y: showTop ? 0 : 12,
          pointerEvents: showTop ? "auto" : "none",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        aria-label="Back to top"
        className="fixed right-6 bottom-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-sm transition-colors duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
      >
        <ArrowUp className="h-4 w-4" />
      </motion.button>
    </>
  );
}
