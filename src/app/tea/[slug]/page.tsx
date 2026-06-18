import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import PageHero from "@/components/PageHero";
import AssetImage from "@/components/AssetImage";
import { getProductBySlug, products } from "@/data/products";

type TeaPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: TeaPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  return {
    title: `${product.title} — Shanyun Tea`,
    description: product.description,
  };
}

export default async function TeaPage({ params }: TeaPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <Header />
      <PageHero
        eyebrow={product.origin}
        title={product.title}
        text={product.description}
      />
      <section className="bg-section py-14 sm:py-16">
        <div className="section-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-md border border-gold/30 bg-card/70 shadow-dusk">
              <div className="aspect-[16/10] overflow-hidden">
                <AssetImage
                  src={product.image}
                  alt={product.title}
                  label={product.image}
                  imgClassName="scale-[1.01]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(3,17,31,0.62))]" />
              <div className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-2 p-5">
                <span className="border border-gold/40 bg-navy/72 px-3 py-1 text-xs uppercase tracking-[0.16em] text-gold-light backdrop-blur">
                  {product.type}
                </span>
                <span className="border border-gold/40 bg-navy/72 px-3 py-1 text-xs uppercase tracking-[0.16em] text-gold-light backdrop-blur">
                  {product.origin}
                </span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:grid-cols-2">
              {Object.entries({
                Температура: product.brewing.temperature,
                Проливы: product.brewing.infusions,
                Пропорция: product.brewing.ratio,
                Время: product.brewing.time,
              }).map(([label, value]) => (
                <div key={label} className="rounded-md border border-gold/18 bg-navy/42 p-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-gold">{label}</p>
                  <p className="mt-1 leading-5 text-cream/82">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6">
            <InfoCard title="Характер">
              <p>{product.story}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.profile.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-gold/30 px-3 py-1 text-xs uppercase tracking-[0.14em] text-gold-light"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </InfoCard>
            <InfoCard title="Как заваривать">
              <ol className="grid gap-4">
                {[
                  "Прогрейте гайвань или маленький чайник горячей водой.",
                  "Быстро промойте лист первым коротким проливом и слейте настой.",
                  "Начинайте с коротких проливов и увеличивайте время постепенно.",
                  "Оценивайте не только вкус, но и аромат крышки, текстуру и послевкусие.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/45 text-xs font-semibold text-gold-light">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </InfoCard>
          </div>
        </div>
        <div className="section-shell mt-8">
          <InfoCard title="Что важно знать">
            <ul className="grid gap-3 md:grid-cols-3">
              {product.facts.map((fact) => (
                <li key={fact} className="border-l border-gold/35 pl-4">
                  {fact}
                </li>
              ))}
            </ul>
          </InfoCard>
        </div>
      </section>
      <Footer />
    </main>
  );
}
