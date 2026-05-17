import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";
import EngineeringOutlinedIcon from "@mui/icons-material/EngineeringOutlined";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { SERVICES } from "@/data/siteData";

const ICONS = [
  PrecisionManufacturingOutlinedIcon,
  ConstructionOutlinedIcon,
  EngineeringOutlinedIcon,
];

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="rounded-3xl border border-white/5 bg-surface-elevated px-6 py-14 shadow-2xl md:px-12 md:py-16">
          <AnimateOnScroll>
            <div className="text-center">
              <p className="text-eyebrow">Construtora Nunes Medeiros</p>
              <h2 className="text-heading mt-4">
                Serviços agroindustriais - Portuários - Pavimentações
              </h2>
              <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-gradient-accent" />
            </div>
          </AnimateOnScroll>

          <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
            {SERVICES.map((service, index) => {
              const Icon = ICONS[index];
              return (
                <AnimateOnScroll key={service.title} delay={index * 120}>
                  <article className="flex h-full flex-col items-center rounded-2xl border border-white/10 bg-background px-6 py-12 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent-from/40 hover:shadow-lg hover:shadow-accent-from/10">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-accent">
                      <Icon className="!text-5xl !text-white" />
                    </div>
                    <h3 className="text-subheading mt-8">{service.title}</h3>
                    <p className="text-lead mt-3 text-foreground-muted">
                      {service.subtitle}
                    </p>
                  </article>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
