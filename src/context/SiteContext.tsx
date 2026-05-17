"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

type SiteContextValue = {
  activeSection: string;
  setActiveSection: (id: string) => void;
  messages: ContactMessage[];
  addMessage: (name: string, email: string) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState("home");
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const addMessage = useCallback((name: string, email: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name,
        email,
        createdAt: new Date().toISOString(),
      },
    ]);
  }, []);

  const value = useMemo(
    () => ({ activeSection, setActiveSection, messages, addMessage }),
    [activeSection, messages, addMessage],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite deve ser usado dentro de SiteProvider");
  }
  return ctx;
}
