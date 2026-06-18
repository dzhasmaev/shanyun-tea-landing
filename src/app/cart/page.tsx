import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import PageHero from "@/components/PageHero";
import { bestsellers } from "@/data/bestsellers";
import Link from "next/link";

export default function CartPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Корзина"
        title="Соберите свою чайную полку"
        text="Корзина подготовлена под оформление заказа. Сейчас здесь показаны рекомендации из бестселлеров, которые можно использовать как стартовый набор."
        image="/images/mountains-cta.jpg"
      />
      <section className="bg-section py-16">
        <div className="section-shell grid gap-6 md:grid-cols-2">
          {bestsellers.map((item) => (
            <InfoCard key={item.title} title={item.title}>
              <p>{item.weight}</p>
              <p className="mt-3 text-2xl font-semibold text-gold-light">{item.price}</p>
              <Link
                href={`/tea/${item.slug}`}
                className="mt-5 inline-flex border border-gold/45 px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light transition hover:bg-gold hover:text-navy"
              >
                Подробнее
              </Link>
            </InfoCard>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
