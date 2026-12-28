import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WelcomeEntrance } from "@/components/WelcomeEntrance";

afterEach(cleanup);

describe("confirmação de idade", () => {
  it("abre o simulador ao confirmar a maioridade", () => {
    render(<WelcomeEntrance><p>Conteúdo do simulador</p></WelcomeEntrance>);
    expect(screen.getByText("Conteúdo do simulador")).not.toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Sim" }));
    expect(screen.getByText("Conteúdo do simulador")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Sim" })).not.toBeInTheDocument();
  });

  it("mantém o simulador fechado para menores e permite voltar à pergunta", () => {
    render(<WelcomeEntrance><p>Conteúdo do simulador</p></WelcomeEntrance>);
    fireEvent.click(screen.getByRole("button", { name: "Não" }));
    expect(screen.getByText("Este simulador é para maiores de 18 anos.")).toBeVisible();
    expect(screen.getByText("Conteúdo do simulador")).not.toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Voltar" }));
    expect(screen.getByRole("button", { name: "Sim" })).toBeVisible();
  });
});