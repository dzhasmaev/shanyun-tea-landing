import { Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Магазин",
    links: [
      ["Ассортимент", "/collection"],
      ["Бестселлеры", "/info/bestsellers"],
      ["Новинки", "/info/new"],
      ["Подарочные наборы", "/info/gifts"],
    ],
  },
  {
    title: "О чае",
    links: [
      ["О китайском чае", "/about"],
      ["Происхождение", "/info/origin"],
      ["Польза чая", "/info/benefits"],
      ["Чайная культура", "/info/culture"],
    ],
  },
  {
    title: "Помощь",
    links: [
      ["Доставка и оплата", "/delivery"],
      ["Возврат и обмен", "/info/returns"],
      ["Частые вопросы", "/info/faq"],
      ["Уход за чаем", "/info/care"],
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contacts" className="bg-[#020b13] pt-14">
      <div className="section-shell grid gap-10 pb-10 lg:grid-cols-[1.25fr_2fr_1.1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-6 text-cream/68">
            Премиальный китайский чай для спокойного чайного пути.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Send].map((Icon, index) => (
              <Link
                key={index}
                href="/contacts"
                className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 text-gold-light transition hover:bg-gold hover:text-navy"
                aria-label={index === 0 ? "Instagram" : "Telegram"}
              >
                <Icon size={18} strokeWidth={1.6} />
              </Link>
            ))}
            <Link
              href="/contacts"
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 text-sm font-semibold text-gold-light transition hover:bg-gold hover:text-navy"
              aria-label="VK"
            >
              vk
            </Link>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-light">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-cream/62">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition hover:text-gold-light">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-light">
            Контакты
          </h3>
          <ul className="mt-4 space-y-4 text-sm text-cream/70">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-gold" /> +7 (999) 123-45-67
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold" /> info@shanyuntea.ru
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-gold" /> Москва, Россия
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/10 py-5">
        <div className="section-shell flex flex-col gap-3 text-xs text-cream/42 sm:flex-row sm:justify-between">
          <p>© 2026 Shanyun Tea. Все права защищены.</p>
          <div className="flex gap-5">
            <Link href="/info/privacy" className="hover:text-gold-light">Политика конфиденциальности</Link>
            <Link href="/info/terms" className="hover:text-gold-light">Пользовательское соглашение</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
