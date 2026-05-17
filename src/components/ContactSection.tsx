"use client";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { EMAIL } from "@/data/siteData";
import { useSite } from "@/context/SiteContext";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "var(--surface-elevated)",
    borderRadius: 2,
    color: "#e8e8e8",
    "& fieldset": { borderColor: "var(--border-subtle)" },
    "&:hover fieldset": { borderColor: "rgba(0, 183, 212, 0.5)" },
    "&.Mui-focused fieldset": { borderColor: "var(--accent-from)" },
  },
  "& .MuiInputLabel-root": { color: "var(--foreground-muted)" },
  "& .MuiInputLabel-root.Mui-focused": { color: "var(--accent-from)" },
};

export function ContactSection() {
  const { messages, addMessage } = useSite();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (name && email) {
      addMessage(name, email);
      form.reset();
    }
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-surface py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent-from/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-accent-to/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-8">
        <AnimateOnScroll>
        <div className="mb-10 flex justify-center">
          <div className="rounded-full bg-gradient-accent p-5">
            <EmailOutlinedIcon sx={{ fontSize: 56, color: "#fff" }} />
          </div>
        </div>

        <h2 className="text-heading">Email de Contato</h2>
        <a
          href={`mailto:${EMAIL}`}
          className="text-lead mt-5 inline-block font-semibold text-gradient-accent transition-opacity hover:opacity-80"
        >
          {EMAIL}
        </a>
        </AnimateOnScroll>

        <AnimateOnScroll delay={150}>
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-14 max-w-md space-y-6 text-left"
        >
          <TextField
            name="name"
            label="Nome"
            fullWidth
            required
            variant="outlined"
            sx={fieldSx}
          />
          <TextField
            name="email"
            label="E-mail"
            type="email"
            fullWidth
            required
            variant="outlined"
            sx={fieldSx}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            className="!mt-8 !rounded-full !py-3.5 !text-base !font-bold"
            sx={{ textTransform: "uppercase" }}
          >
            Salvar
          </Button>
        </form>
        </AnimateOnScroll>

        {messages.length > 0 && (
          <ul
            className="text-body-lg mx-auto mt-12 max-w-md space-y-3 text-left"
            data-testid="messages-list"
          >
            {messages.map((m) => (
              <li
                key={m.id}
                className="rounded-xl border border-white/10 bg-background px-5 py-3 text-foreground"
              >
                {m.name} — {m.email}
              </li>
            ))}
          </ul>
        )}

        <Button
          href={`mailto:${EMAIL}`}
          component="a"
          variant="outlined"
          className="!mt-14 !rounded-full !border-accent-from !px-12 !py-3.5 !text-base !font-bold !text-accent-from hover:!border-accent-to hover:!bg-accent-from/10"
          sx={{ textTransform: "uppercase" }}
        >
          Fale conosco
        </Button>
      </div>
    </section>
  );
}
