"use client";

import Button from "@mui/material/Button";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { useSite } from "@/context/SiteContext";

export function AboutSection() {
  const { setActiveSection } = useSite();

  const goToContact = () => {
    setActiveSection("contato");
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="quem-somos"
      className="relative overflow-hidden bg-surface py-24 md:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-accent-from/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 md:px-6">
        <AnimateOnScroll>
          <div className="mb-8 flex items-center justify-center gap-3 md:justify-start">
            <span className="rounded-lg bg-gradient-accent px-4 py-1.5 text-base font-bold text-white shadow-md">
              NUNES
            </span>
            <span className="text-subheading tracking-wide">
              MEDEIROS
            </span>
          </div>

          <h2 className="text-heading text-center md:text-left">Quem Somos</h2>
          <div className="mx-auto my-5 h-1.5 w-20 rounded-full bg-gradient-accent md:mx-0" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={150}>
          <div className="space-y-6 text-center md:text-left">
            <p className="text-body-lg">
              A Construtora Nunes Medeiros é uma empresa de origem brasileira,
              fundada em 2001 pelos sócios Eugênio de Medeiros Nunes e seu pai,
              José Eugênio Nunes.
            </p>
            <p className="text-body-lg">
              Foi criada para atender a demanda do agronegócio maranhense e
              atualmente está presente em todo território nacional, com atuação em
              diversos segmentos industriais.
            </p>
            <p className="text-body-lg">
              Nossos princípios são baseados em confiança. Todas as nossas
              relações com clientes, fabricantes, fornecedores e funcionários são
              conduzidas com confiança, ética e respeito mútuo.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={250}>
          <div className="mt-10 flex justify-center md:justify-start">
            <Button
              onClick={goToContact}
              variant="contained"
              color="primary"
              className="!rounded-full !px-12 !py-3.5 !text-base !font-bold"
              sx={{ textTransform: "uppercase" }}
            >
              Fale conosco
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
