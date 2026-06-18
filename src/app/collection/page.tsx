import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function CollectionPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Коллекция"
        title="Четыре характера китайского чая"
        text="Подборка построена вокруг разных способов обработки: микробная ферментация пуэра, медленное созревание шена, минеральная прожарка уишаньского улуна и анаэробная обработка габа-чая."
        image="/images/hero-poster.jpg"
      />
      <section className="bg-section py-16">
        <div className="section-shell grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
