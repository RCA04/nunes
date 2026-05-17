import { renderHook, act } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteProvider, useSite } from "./SiteContext";

describe("SiteContext", () => {
  it("atualiza o estado global ao adicionar mensagem", () => {
    const { result } = renderHook(() => useSite(), {
      wrapper: SiteProvider,
    });

    expect(result.current.messages).toHaveLength(0);

    act(() => {
      result.current.addMessage("Maria", "maria@test.com");
    });

    expect(result.current.messages).toHaveLength(1);
    expect(result.current.messages[0].name).toBe("Maria");
    expect(result.current.messages[0].email).toBe("maria@test.com");
  });
});
