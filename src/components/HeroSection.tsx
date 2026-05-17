"use client";

import Image from "next/image";
import Button from "@mui/material/Button";
import { useSite } from "@/context/SiteContext";

export function HeroSection() {
  const { setActiveSection } = useSite();

  const goToAbout = () => {
    setActiveSection("quem-somos");
    document.getElementById("quem-somos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent-from/8 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent-to/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-from/40 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="z-10">
          <h1 className="text-display animate-fade-in-up">
            Referência no segmento{" "}
            <span className="text-gradient-accent">Agroindustrial Brasileiro.</span>
          </h1>
          <div className="my-6 h-1.5 w-20 rounded-full bg-gradient-accent animate-fade-in-up delay-200" />
          <p className="text-lead max-w-2xl animate-fade-in-up delay-300">
            A Construtora Nunes Medeiros é uma empresa de origem brasileira,
            fundada em 2001 pelos sócios Eugênio de Medeiros Nunes e seu pai,
            José Eugênio Nunes.
          </p>
          <Button
            onClick={goToAbout}
            variant="contained"
            color="primary"
            className="!mt-10 !rounded-full !px-12 !py-3.5 !text-base !font-bold !tracking-wide animate-fade-in-up delay-400"
            sx={{ textTransform: "uppercase" }}
          >
            Saiba mais
          </Button>
        </div>

        <div className="relative h-[340px] animate-scale-in delay-300 md:h-[520px]">
          <div
            className="absolute inset-0 overflow-hidden rounded-l-[200px] ring-2 ring-accent-from/40 md:rounded-l-[280px]"
            style={{ clipPath: "ellipse(85% 100% at 100% 50%)" }}
          >
            <Image
              src="/images/nunesmedeiros_home_1-1.webp"
              alt="Instalação portuária agroindustrial"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
