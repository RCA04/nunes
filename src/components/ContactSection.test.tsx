import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SiteProvider } from "@/context/SiteContext";
import { ContactSection } from "./ContactSection";

function renderContact() {
  return render(
    <SiteProvider>
      <ContactSection />
    </SiteProvider>,
  );
}

describe("ContactSection", () => {
  it("cria um novo registro de contato ao enviar o formulário", async () => {
    const user = userEvent.setup();
    renderContact();

    await user.type(screen.getByLabelText(/nome/i), "João Silva");
    await user.type(screen.getByLabelText(/e-mail/i), "joao@test.com");
    await user.click(screen.getByRole("button", { name: /salvar/i }));

    expect(await screen.findByText(/João Silva — joao@test.com/)).toBeInTheDocument();
  });
});
