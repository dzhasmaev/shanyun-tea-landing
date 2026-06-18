import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";

export default function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Shanyun Tea">
      <Image
        src={assetPath("/images/logo.svg")}
        alt=""
        width={70}
        height={40}
        className="h-10 w-[70px]"
        priority
      />
      <span className="hidden leading-none sm:block">
        <span className="block font-serif text-xl font-semibold tracking-[0.12em] text-gold-light">
          山韵茶坊
        </span>
        <span className="block pt-1 text-[10px] uppercase tracking-[0.32em] text-gold">
          Shanyun Tea
        </span>
      </span>
    </Link>
  );
}
