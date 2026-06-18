import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AssetImage from "./AssetImage";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
};

export default function PageHero({ eyebrow, title, text, image }: PageHeroProps) {
  const hasImage = Boolean(image);

  return (
    <section className="relative overflow-hidden border-b border-gold/15 bg-navy pt-28">
      <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_10%_10%,rgba(201,154,91,0.18),transparent_26rem),radial-gradient(circle_at_85%_20%,rgba(49,93,103,0.28),transparent_30rem)]" />
      {hasImage ? (
        <div className="absolute inset-0 opacity-18 blur-sm">
          <AssetImage src={image!} alt="" label={image} imgClassName="scale-110" />
        </div>
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,17,31,0.96)_0%,rgba(3,17,31,0.88)_48%,rgba(3,17,31,0.76)_100%),linear-gradient(180deg,rgba(3,17,31,0.2),rgba(3,17,31,0.9))]" />
      <div
        className={
          hasImage
            ? "section-shell relative z-10 grid items-center gap-10 py-14 sm:py-16 lg:min-h-[560px] lg:grid-cols-[minmax(0,0.98fr)_minmax(420px,0.82fr)]"
            : "section-shell relative z-10 py-14 sm:py-16 lg:py-20"
        }
      >
        <div className={hasImage ? "" : "mx-auto max-w-5xl text-center"}>
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-cream/64 transition hover:text-gold-light"
          >
            <ArrowLeft size={16} /> На главную
          </Link>
          <p className="mb-4 text-xs uppercase tracking-[0.32em] text-gold">{eyebrow}</p>
          <h1
            className={
              hasImage
                ? "max-w-3xl font-serif text-5xl font-semibold leading-none text-gold-light sm:text-7xl"
                : "mx-auto max-w-4xl font-serif text-5xl font-semibold leading-none text-gold-light sm:text-7xl lg:text-8xl"
            }
          >
            {title}
          </h1>
          <p
            className={
              hasImage
                ? "mt-6 max-w-2xl text-lg leading-8 text-cream/74"
                : "mx-auto mt-6 max-w-3xl text-lg leading-8 text-cream/74"
            }
          >
            {text}
          </p>
        </div>

        {hasImage ? (
          <div className="relative">
            <div className="absolute -inset-4 rounded-md border border-gold/10 bg-gold/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-md border border-gold/28 bg-card/70 p-2 shadow-dusk">
              <div className="aspect-[16/10] overflow-hidden rounded-sm">
                <AssetImage src={image!} alt={title} label={image} />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
