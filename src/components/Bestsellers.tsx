import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { bestsellers } from "@/data/bestsellers";
import AssetImage from "./AssetImage";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Bestsellers() {
  return (
    <section className="border-y border-gold/15 bg-section py-10">
      <div className="section-shell">
        <Reveal>
          <SectionTitle title="Бестселлеры" />
        </Reveal>
        <div className="flex snap-x gap-0 overflow-x-auto rounded-md border border-gold/35 bg-card/70 shadow-dusk">
          {bestsellers.map((item) => (
            <article
              key={item.title}
              className="grid min-w-[270px] flex-1 snap-start grid-cols-[112px_1fr_44px] items-center gap-4 border-r border-gold/20 p-3 last:border-r-0"
            >
              <div className="h-24 overflow-hidden rounded-sm">
                <AssetImage src={item.image} alt={item.title} label={item.image} />
              </div>
              <div>
                <h3 className="text-sm font-semibold leading-5 text-cream">{item.title}</h3>
                <p className="mt-1 text-xs text-mist">{item.weight}</p>
                <p className="mt-3 text-lg font-semibold text-gold-light">{item.price}</p>
              </div>
              <Link
                href="/cart"
                className="grid h-9 w-9 place-items-center self-end rounded-full border border-gold/55 text-gold-light transition hover:bg-gold hover:text-navy"
                aria-label={`Добавить в корзину: ${item.title}`}
              >
                <ShoppingBag size={17} strokeWidth={1.6} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
