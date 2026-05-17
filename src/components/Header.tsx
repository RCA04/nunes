"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import { NAV_ITEMS, PHONE } from "@/data/siteData";
import { useSite } from "@/context/SiteContext";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Header() {
  const { setActiveSection } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setActiveSection(id);
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="animate-fade-in sticky top-0 z-50 border-b border-white/5 bg-surface/95 shadow-lg shadow-black/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("home");
          }}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src="/images/construtora_nunes_medeiros_logo_menu.png"
            alt="Construtora Nunes Medeiros"
            width={200}
            height={51}
            className="h-10 w-auto md:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-white/5 hover:text-accent-from md:text-lg"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <IconButton
            className="md:!hidden !text-white"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <MenuIcon />
          </IconButton>

          <Button
            variant="contained"
            color="primary"
            onClick={() => handleNav("contato")}
            className="!hidden !rounded-xl !px-4 !py-2 !normal-case !shadow-md sm:!flex"
            sx={{ textTransform: "none" }}
          >
            <span className="flex flex-col items-start leading-tight">
              <span className="text-xs font-normal opacity-90">Fale conosco</span>
              <span className="text-sm font-bold">{PHONE}</span>
            </span>
          </Button>
        </div>
      </div>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              bgcolor: "var(--surface)",
              color: "var(--foreground)",
              borderLeft: "1px solid var(--border-subtle)",
            },
          },
        }}
      >
        <div className="flex w-72 flex-col gap-2 p-4">
          <div className="mb-2 flex justify-end">
            <IconButton
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              sx={{ color: "inherit" }}
            >
              <CloseIcon />
            </IconButton>
          </div>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="rounded-lg px-4 py-3 text-left text-lg font-medium text-foreground hover:bg-white/5 hover:text-accent-from"
            >
              {item.label}
            </button>
          ))}
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={() => handleNav("contato")}
            className="!mt-4 !rounded-xl"
            sx={{ textTransform: "none" }}
          >
            Fale conosco — {PHONE}
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
