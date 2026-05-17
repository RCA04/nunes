"use client";

import { useEffect, useState } from "react";
import IconButton from "@mui/material/IconButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <IconButton
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      className="!fixed !bottom-8 !right-8 !z-50 !border !border-accent-from/50 !bg-surface-elevated !text-accent-from hover:!bg-gradient-accent hover:!text-white"
      sx={{ width: 44, height: 44 }}
    >
      <KeyboardArrowUpIcon />
    </IconButton>
  );
}
