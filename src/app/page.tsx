import Assortment from "@/components/Assortment";
import Bestsellers from "@/components/Bestsellers";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ritual from "@/components/Ritual";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Assortment />
      <WhyUs />
      <Ritual />
      <Bestsellers />
      <CTA />
      <Footer />
    </main>
  );
}
