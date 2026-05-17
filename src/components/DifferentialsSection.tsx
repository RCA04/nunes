"use client";

import { useState } from "react";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { GALLERY_IMAGES } from "@/data/siteData";

const THUMBNAILS = GALLERY_IMAGES.slice(0, 5);

export function DifferentialsSection() {
  const [active, setActive] = useState(0);
  const total = GALLERY_IMAGES.length;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section className="bg-surface py-24 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-6">
        <AnimateOnScroll className="order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <Image
              src={GALLERY_IMAGES[active].src}
              alt={GALLERY_IMAGES[active].alt}
              fill
              className="object-cover transition-opacity duration-500"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={active === 0}
            />
            <IconButton
              onClick={prev}
              className="!absolute !left-3 !top-1/2 !-translate-y-1/2 !bg-gradient-accent !text-white"
              aria-label="Imagem anterior"
              size="small"
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              onClick={next}
              className="!absolute !right-3 !top-1/2 !-translate-y-1/2 !bg-gradient-accent !text-white"
              aria-label="Próxima imagem"
              size="small"
            >
              <ChevronRightIcon />
            </IconButton>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {THUMBNAILS.map((img, index) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(index)}
                className={`relative aspect-[4/3] overflow-hidden rounded-lg transition ${
                  active === index
                    ? "ring-2 ring-accent-from ring-offset-2 ring-offset-surface"
                    : "opacity-50 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </button>
            ))}
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll className="order-2 lg:pl-4" delay={150}>
          <h2 className="text-heading">Nossos diferenciais.</h2>
          <div className="my-5 h-1.5 w-20 rounded-full bg-gradient-accent" />
          <div className="space-y-6">
            <p className="text-body-lg">
              Satisfação do cliente e excelência no trabalho executado são rotinas
              a serem cumpridas, dia após dia. Desenvolvimento de soluções com foco
              na real necessidade do cliente.
            </p>
            <p className="text-body-lg">
              Guiada por um sistema de segurança robusto que tem como política o
              cumprimento das normas de segurança e meio ambiente aplicáveis, com
              objetivo de garantir zero lesões e o desenvolvimento de uma cultura
              de segurança resiliente.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
