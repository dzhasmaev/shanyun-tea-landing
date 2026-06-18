import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  children: ReactNode;
};

export default function InfoCard({ title, children }: InfoCardProps) {
  return (
    <article className="rounded-md border border-gold/25 bg-card/70 p-6 shadow-dusk">
      <h2 className="font-serif text-3xl font-semibold text-gold-light">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-cream/72">{children}</div>
    </article>
  );
}
