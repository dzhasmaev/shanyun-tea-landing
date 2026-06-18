"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AssetImage from "./AssetImage";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-md border border-gold/35 bg-card/86 shadow-dusk transition hover:border-gold/70 hover:shadow-gold"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-gold/15">
        <AssetImage
          src={product.image}
          alt={product.title}
          label={`Добавьте ${product.image}`}
          className="transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="px-6 py-5 text-center">
        <h3 className="font-serif text-3xl font-semibold text-gold-light">
          {product.title}
        </h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-cream/72">
          {product.description}
        </p>
        <Link
          href={`/tea/${product.slug}`}
          className="mt-5 inline-flex border border-gold/55 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-gold hover:text-navy"
        >
          Подробнее
        </Link>
      </div>
    </motion.article>
  );
}
