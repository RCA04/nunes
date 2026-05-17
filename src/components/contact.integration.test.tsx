import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SiteProvider } from "@/context/SiteContext";
import { ContactSection } from "./ContactSection";

describe("Integração — formulário de contato", () => {
  it("simula clique no botão Salvar e exibe mensagem na listagem", async () => {
    const user = userEvent.setup();

    render(
      <SiteProvider>
        <ContactSection />
      </SiteProvider>,
    );

    const form = screen.getByRole("button", { name: /salvar/i }).closest("form");
    expect(form).toBeTruthy();

    await user.type(screen.getByLabelText(/nome/i), "Ana Costa");
    await user.type(screen.getByLabelText(/e-mail/i), "ana@empresa.com.br");
    await user.click(within(form!).getByRole("button", { name: /salvar/i }));

    const list = await screen.findByTestId("messages-list");
    expect(within(list).getByText(/Ana Costa/)).toBeInTheDocument();
    expect(within(list).getByText(/ana@empresa.com.br/)).toBeInTheDocument();
  });
});
