import { ArrowRight } from "lucide-react";
import Link from "next/link";
import AssetImage from "./AssetImage";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="cta" className="relative min-h-72 overflow-hidden">
      <div className="absolute inset-0">
        <AssetImage
          src="/images/mountains-cta.jpg"
          alt="Горы Китая"
          label="Добавьте /images/mountains-cta.jpg"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,17,31,0.62),rgba(3,17,31,0.84)),linear-gradient(90deg,rgba(3,17,31,0.92),rgba(3,17,31,0.38),rgba(3,17,31,0.92))]" />
      <div className="section-shell relative z-10 flex min-h-72 flex-col items-center justify-center py-12 text-center">
        <Reveal>
          <h2 className="font-serif text-5xl font-semibold leading-none text-cream sm:text-6xl">
            Выберите свой чай
          </h2>
          <p className="mt-3 text-base text-cream/78">
            Погрузитесь в мир вкуса и традиций
          </p>
          <Link
            href="/collection"
            className="group mt-6 inline-flex h-12 items-center gap-4 bg-gold px-7 text-xs font-bold uppercase tracking-[0.18em] text-navy shadow-gold transition hover:bg-gold-light"
          >
            Перейти в коллекцию
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
