import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import PageHero from "@/components/PageHero";
import { products } from "@/data/products";
import Link from "next/link";

export default function SearchPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Поиск"
        title="Найдите чай по настроению"
        text="В этой версии поиска собраны ключевые направления коллекции. Выберите мягкий, свежий, минеральный или вечерний профиль."
        image="/images/hero-poster.jpg"
      />
      <section className="bg-section py-16">
        <div className="section-shell grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <InfoCard key={product.slug} title={product.title}>
              <p>{product.description}</p>
              <Link
                href={`/tea/${product.slug}`}
                className="mt-5 inline-flex border border-gold/45 px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light transition hover:bg-gold hover:text-navy"
              >
                Открыть
              </Link>
            </InfoCard>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
