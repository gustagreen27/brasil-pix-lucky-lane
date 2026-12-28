import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PurchasePayment } from "@/components/PurchasePayment";

vi.mock("@tanstack/react-router", () => ({ Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

function openCode() {
  render(<PurchasePayment name="PESSOA TESTE" />);
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "Pagar Agora!" }));
}

describe("compra simulada", () => {
  it("só mostra o código após aceitar a simulação, sem sair da etapa", () => {
    render(<PurchasePayment name="PESSOA TESTE" />);
    const pay = screen.getByRole("button", { name: "Pagar Agora!" });
    expect(pay).toBeDisabled();
    fireEvent.click(pay);
    expect(screen.queryByLabelText("Código ilustrativo")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(pay);
    expect(screen.getByLabelText("Código ilustrativo")).toHaveValue("SORTE-ONLINE-DEMONSTRACAO-SEM-VALOR-NAO-PAGAR");
    expect(screen.getByText("Nome: PESSOA TESTE")).toBeVisible();
  });
  it("expira a demonstração após cinco minutos", () => {
    vi.useFakeTimers();
    openCode();
    expect(screen.getByText(/05:00 minutos/)).toBeVisible();
    for (let i = 0; i < 300; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText("Demonstração expirada. Nenhum pagamento foi realizado.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Copiar código" })).toBeDisabled();
  });
  it("permite pausar a contagem", () => {
    vi.useFakeTimers();
    openCode();
    fireEvent.click(screen.getByRole("button", { name: "Pausar contagem" }));
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByText(/05:00 minutos/)).toBeVisible();
  });
  it("copia apenas o texto de demonstração", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    openCode();
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copiar código" })); });
    expect(writeText).toHaveBeenCalledWith("SORTE-ONLINE-DEMONSTRACAO-SEM-VALOR-NAO-PAGAR");
    expect(screen.getByRole("status")).toHaveTextContent("Código de demonstração copiado.");
  });
});
