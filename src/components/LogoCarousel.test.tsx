import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LogoCarousel } from "./LogoCarousel";

const logos = [
  { name: "JBS", src: "/images/jbs-original1.png" },
  { name: "CHS", src: "/images/chs.png" },
];

describe("LogoCarousel", () => {
  it("renderiza a listagem de logos na tela", () => {
    render(<LogoCarousel logos={logos} />);
    expect(screen.getByAltText("JBS")).toBeInTheDocument();
    expect(screen.getByAltText("CHS")).toBeInTheDocument();
  });
});
