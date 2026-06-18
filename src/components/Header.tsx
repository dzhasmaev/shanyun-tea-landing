"use client";

import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import Logo from "./Logo";

const nav = [
  ["Ассортимент", "/collection"],
  ["О чае", "/about"],
  ["Заваривание", "/brewing"],
  ["Доставка", "/delivery"],
  ["Контакты", "/contacts"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-gold/20 transition-colors duration-500",
        scrolled ? "bg-navy/88 shadow-dusk backdrop-blur-xl" : "bg-navy/62 backdrop-blur-md",
      )}
    >
      <div className="section-shell flex h-[74px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-10 text-sm text-cream/86 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-gold-light">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 text-cream">
          {[Search, UserRound, ShoppingBag].map((Icon, index) => (
            <Link
              key={index}
              href={["/search", "/profile", "/cart"][index]}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-transparent text-cream/82 transition hover:border-gold/30 hover:text-gold-light"
              aria-label={["Поиск", "Профиль", "Корзина"][index]}
            >
              <Icon size={20} strokeWidth={1.6} />
              {index === 2 ? (
                <span className="absolute right-1.5 top-1 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-semibold text-navy">
                  0
                </span>
              ) : null}
            </Link>
          ))}
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/25 text-gold-light lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Открыть меню"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden border-t border-gold/10 bg-navy/96 backdrop-blur-xl transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <nav className="section-shell min-h-0">
          <div className="flex flex-col py-4">
            {nav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="border-b border-gold/10 py-4 text-sm text-cream/88"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
