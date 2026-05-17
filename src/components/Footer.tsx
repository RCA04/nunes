import Image from "next/image";
import Link from "next/link";
import InstagramIcon from "@mui/icons-material/Instagram";
import IconButton from "@mui/material/IconButton";
import { INSTAGRAM_URL } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-6 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/images/construtora_nunes_medeiros_logo_menu.png"
            alt="Nunes Medeiros"
            width={160}
            height={40}
            className="h-8 w-auto brightness-0 invert"
          />
        </div>

        <p className="text-body-lg text-center text-foreground-muted">
          © 2026 Nunes Medeiros. Todos os direitos reservados.
        </p>

        <Link href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <IconButton aria-label="Instagram" className="!text-accent-from">
            <InstagramIcon />
          </IconButton>
        </Link>
      </div>
    </footer>
  );
}
