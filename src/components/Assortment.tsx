import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Assortment() {
  return (
    <section id="assortment" className="relative bg-section py-16">
      <div className="absolute inset-0 bg-radial-gold opacity-80" />
      <div className="section-shell relative">
        <Reveal>
          <SectionTitle
            title="Ассортимент"
            subtitle="Откройте для себя изысканные сорта китайского чая"
          />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Reveal key={product.title} delay={index * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
