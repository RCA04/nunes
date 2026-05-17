import Image from "next/image";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { INSTAGRAM_GRID, INSTAGRAM_URL } from "@/data/siteData";

const GRID_IMAGES = INSTAGRAM_GRID.slice(0, 4);

export function InstagramSection() {
  return (
    <section id="rede-social" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <AnimateOnScroll>
        <div className="grid min-h-[440px] overflow-hidden rounded-2xl border border-white/5 shadow-2xl md:min-h-[500px] md:grid-cols-4 md:grid-rows-2">
          {/* Painel esquerdo — ocupa 2 colunas e 2 linhas */}
          <div className="col-span-2 row-span-2 flex flex-col justify-between bg-gradient-accent p-8 md:p-12">
            <div>
              <span className="text-eyebrow inline-flex rounded-full bg-black/30 px-5 py-1.5 text-white">
                REDE <span className="text-white/90">SOCIAL</span>
              </span>
              <h2 className="text-display mt-6">Instagram</h2>
              <div className="my-5 h-1 w-16 rounded-full bg-white/40" />
              <p className="text-lead max-w-md text-white/90">
                Acompanhe nosso perfil e fique por dentro de tudo que a Nossa
                Construtora oferece.
              </p>
            </div>
            <Link href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Image
                src="/images/instagram.png"
                alt="Instagram"
                width={80}
                height={80}
                className="mt-8"
              />
            </Link>
          </div>

          {/* Grid 2x2 de imagens à direita */}
          {GRID_IMAGES.map((img) => (
            <div
              key={img.src}
              className="relative min-h-[200px] md:min-h-0"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
          ))}
        </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
