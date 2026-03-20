"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 py-32 text-center md:px-8">
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.15, delayChildren: 0.1 }}
        className="flex max-w-4xl flex-col items-center gap-8"
      >
        <motion.span
          variants={variants}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="block text-sm font-medium uppercase tracking-widest text-[#7A7A7A]"
        >
          Senior Freelance Engineering Studio
        </motion.span>

        <motion.h1
          variants={variants}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          We build and scale modern web&nbsp;applications.
        </motion.h1>

        <motion.p
          variants={variants}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl text-lg leading-relaxed text-[#7A7A7A] md:text-xl"
        >
          Two senior MERN-stack engineers helping startups and growing companies
          ship production-grade web applications — from first commit to scaled
          infrastructure.
        </motion.p>

        <motion.div
          variants={variants}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          <Button variant="primary" size="lg" href="/contact">
            Start a Project
          </Button>
          <Button variant="secondary" size="lg" href="/work">
            View Our Work
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
