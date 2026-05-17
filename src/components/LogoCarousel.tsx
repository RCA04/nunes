import Image from "next/image";

type Logo = { name: string; src: string };

export function LogoCarousel({ logos }: { logos: Logo[] }) {
  return (
    <div className="py-8">
      <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14">
        {logos.map((logo) => (
          <div
            key={logo.name}
            className="flex h-16 w-32 items-center justify-center"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={120}
              height={64}
              className="max-h-14 w-auto object-contain brightness-0 invert opacity-70 transition-opacity hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
