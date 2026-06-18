"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { assetPath } from "@/lib/assetPath";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section id="top" className="relative min-h-svh overflow-hidden">
      <motion.video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={assetPath("/images/hero-poster.jpg")}
        initial={{ opacity: 0, scale: 1.025 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <source src={assetPath("/videos/tea-pour.webm")} type="video/webm" />
        <source src={assetPath("/videos/tea-pour.mp4")} type="video/mp4" />
      </motion.video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,17,31,0.94)_0%,rgba(3,17,31,0.72)_42%,rgba(3,17,31,0.2)_76%),linear-gradient(180deg,rgba(3,17,31,0.22),rgba(3,17,31,0.82))]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy to-transparent" />

      <div className="section-shell relative z-10 flex min-h-svh items-center pt-24">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 text-sm tracking-[0.36em] text-gold-light"
          >
            山韵茶坊
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-6xl font-semibold leading-[0.96] tracking-normal text-gold-light sm:text-7xl lg:text-[96px]"
          >
            Премиальный китайский чай
          </motion.h1>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="my-7 h-px w-24 bg-gold"
          />
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-base leading-7 text-cream/78"
          >
            Глубокий вкус. Спокойный ритуал. Отборные сорта из лучших чайных
            регионов Китая.
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <Link
              href="/collection"
              className="group inline-flex h-12 items-center gap-4 border border-gold/65 px-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:border-gold-light hover:bg-gold/10"
            >
              Смотреть коллекцию
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-5 lg:flex">
        {[0, 1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`h-2 w-2 rounded-full ${dot === 0 ? "bg-gold-light" : "bg-cream/38"}`}
          />
        ))}
      </div>
    </section>
  );
}
