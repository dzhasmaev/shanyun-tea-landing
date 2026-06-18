import { BadgeCheck, Gift, Leaf, Mountain } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const items = [
  {
    icon: Leaf,
    title: "Отборное сырьё",
    text: "Чай собирается вручную на лучших плантациях Китая.",
  },
  {
    icon: Mountain,
    title: "Прямые поставки",
    text: "Работаем напрямую с фермерами и чайными мастерами.",
  },
  {
    icon: BadgeCheck,
    title: "Традиции и качество",
    text: "Соблюдаем культуру обработки, хранения и заваривания чая.",
  },
  {
    icon: Gift,
    title: "Эстетика и забота",
    text: "Красивые упаковки и внимательное отношение к каждому заказу.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden border-y border-gold/10 bg-[linear-gradient(180deg,#061827,#03111f)] py-14"
    >
      <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_8%_90%,rgba(201,154,91,0.16),transparent_22rem),radial-gradient(circle_at_92%_30%,rgba(49,93,103,0.22),transparent_28rem)]" />
      <div className="section-shell relative">
        <Reveal>
          <SectionTitle title="Почему выбирают нас" />
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <div className="flex gap-5">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-gold/55 text-gold-light">
                  <Icon size={30} strokeWidth={1.4} />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-gold-light">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-cream/72">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
