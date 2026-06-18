import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import PageHero from "@/components/PageHero";

export default function ProfilePage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Профиль"
        title="Личный чайный кабинет"
        text="Здесь можно будет хранить избранные сорта, адреса доставки и историю заказов. Визуально страница уже готова под подключение авторизации."
        image="/images/ritual.jpg"
      />
      <section className="bg-section py-16">
        <div className="section-shell grid gap-6 md:grid-cols-3">
          <InfoCard title="Избранное">
            <p>Сохраняйте чаи, к которым хотите вернуться после дегустации.</p>
          </InfoCard>
          <InfoCard title="Заказы">
            <p>История покупок поможет повторить удачную партию или собрать подарок.</p>
          </InfoCard>
          <InfoCard title="Рекомендации">
            <p>После первых заказов кабинет сможет подсказывать близкие по профилю сорта.</p>
          </InfoCard>
        </div>
      </section>
      <Footer />
    </main>
  );
}
