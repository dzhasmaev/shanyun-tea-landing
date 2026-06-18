import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import PageHero from "@/components/PageHero";
import { footerPages } from "@/data/sitePages";

type InfoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(footerPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: InfoPageProps) {
  const { slug } = await params;
  const page = footerPages[slug];

  if (!page) {
    return {};
  }

  return {
    title: `${page.title} — Shanyun Tea`,
    description: page.text,
  };
}

export default async function InfoPage({ params }: InfoPageProps) {
  const { slug } = await params;
  const page = footerPages[slug];

  if (!page) {
    notFound();
  }

  return (
    <main>
      <Header />
      <PageHero eyebrow="Shanyun Tea" title={page.title} text={page.text} image="/images/hero-poster.jpg" />
      <section className="bg-section py-16">
        <div className="section-shell max-w-3xl">
          <InfoCard title="Детали">
            <p>
              Этот раздел оформлен как самостоятельная страница магазина и готов к
              расширению: сюда можно добавить условия, подборки, FAQ, формы или
              коммерческий текст без изменения общей визуальной системы.
            </p>
          </InfoCard>
        </div>
      </section>
      <Footer />
    </main>
  );
}
