import Image from "next/image";
import { PARTNERS_ROW_1, PARTNERS_ROW_2 } from "@/data/siteData";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { LogoCarousel } from "./LogoCarousel";

export function PartnersSection() {
  return (
    <section id="realizacoes" className="bg-background py-12">
      <div className="flex h-16 w-full overflow-hidden">
        <div className="w-24 shrink-0 bg-gradient-accent" />
        <div className="w-24 shrink-0 bg-accent-to" />
        <div className="relative flex-1">
          <Image
            src="/images/11116.jpg"
            alt="Obras da construtora"
            fill
            className="object-cover opacity-80"
            sizes="100vw"
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <AnimateOnScroll>
          <h2 className="text-heading py-12 text-center md:py-14">
            Nossos Clientes
          </h2>
        </AnimateOnScroll>
        <LogoCarousel logos={PARTNERS_ROW_1} />
        <LogoCarousel logos={PARTNERS_ROW_2} />
      </div>
    </section>
  );
}
