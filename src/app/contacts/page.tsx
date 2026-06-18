import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import PageHero from "@/components/PageHero";
import { infoPages } from "@/data/sitePages";

export default function ContactsPage() {
  const page = infoPages.contacts;
  return (
    <main>
      <Header />
      <PageHero {...page} image="/images/mountains-cta.jpg" />
      <section className="bg-section py-16">
        <div className="section-shell grid gap-6 md:grid-cols-3">
          {page.blocks.map((block) => (
            <InfoCard key={block.title} title={block.title}>
              <p>{block.text}</p>
            </InfoCard>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
