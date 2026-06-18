"use client";

import { ArrowRight, CircleDot, FlameKindling, Hand, Waves } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import AssetImage from "./AssetImage";

const steps = [
  { icon: CircleDot, label: "Подготовьте посуду" },
  { icon: Hand, label: "Насыпьте чай" },
  { icon: Waves, label: "Залейте водой" },
  { icon: FlameKindling, label: "Наслаждайтесь моментом" },
];

export default function Ritual() {
  return (
    <section id="ritual" className="overflow-hidden bg-navy py-16">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.08fr_1fr]">
        <motion.div
          className="h-[420px] overflow-hidden rounded-md border border-gold/20 shadow-dusk"
          initial={{ opacity: 0, x: -44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <AssetImage
            src="/images/ritual.jpg"
            alt="Чайный ритуал"
            label="Добавьте /images/ritual.jpg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 lg:grid-cols-[1fr_210px]"
        >
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-gold">山韵茶坊</p>
            <h2 className="font-serif text-5xl font-semibold leading-none text-gold-light sm:text-6xl">
              Чайный ритуал
            </h2>
            <p className="mt-3 font-serif text-2xl text-cream/86">
              Искусство замедлиться
            </p>
            <p className="mt-5 max-w-lg text-base leading-7 text-cream/72">
              Заваривание — это больше, чем приготовление чая. Это момент
              тишины, внимания и внутреннего равновесия.
            </p>
            <Link
              href="/brewing"
              className="group mt-8 inline-flex h-12 items-center gap-4 border border-gold/65 px-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:border-gold-light hover:bg-gold/10"
            >
              Узнать больше
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid content-center gap-4">
            {steps.map(({ icon: Icon, label }, index) => (
              <motion.div
                key={label}
                className="flex items-center gap-4 text-sm text-cream/78"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.55 }}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/45 text-gold-light">
                  <Icon size={22} strokeWidth={1.4} />
                </span>
                {label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
