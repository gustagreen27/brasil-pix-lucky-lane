import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AdminLogoPanel } from "@/components/AdminLogoPanel";

const mocks = vi.hoisted(() => ({ update: vi.fn(), upload: vi.fn(), navigate: vi.fn() }));
vi.mock("@tanstack/react-router", () => ({ useNavigate: () => mocks.navigate }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  from: () => ({ update: mocks.update }),
  storage: { from: () => ({ upload: mocks.upload }) },
} }));

function panel(isAdmin = true) {
  return render(<QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}><AdminLogoPanel isAdmin={isAdmin} /></QueryClientProvider>);
}

beforeEach(() => {
  mocks.update.mockReturnValue({ eq: () => ({ select: () => ({ single: async () => ({ error: null }) }) }) });
  mocks.upload.mockResolvedValue({ error: null });
});
afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe("Painel da logo", () => {
  it("salva o link informado", async () => {
    panel();
    fireEvent.change(screen.getByLabelText("Link da imagem"), { target: { value: "https://example.com/brand.png" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar logo por link" }));
    await waitFor(() => expect(mocks.update).toHaveBeenCalledWith({ logo_url: "https://example.com/brand.png", logo_path: null }));
    await screen.findByText("Logo salva. A alteração será exibida para todos os visitantes.");
  });
  it("envia o arquivo e salva o caminho retornado", async () => {
    panel();
    const file = new File(["test"], "logo.png", { type: "image/png" });
    fireEvent.change(screen.getByLabelText(/Enviar imagem/), { target: { files: [file] } });
    await waitFor(() => expect(mocks.upload).toHaveBeenCalled());
    await waitFor(() => expect(mocks.update).toHaveBeenCalledWith({ logo_url: null, logo_path: expect.stringMatching(/\.png$/) }));
    await screen.findByText("Logo salva. A alteração será exibida para todos os visitantes.");
  });
  it("restaura a logo padrão", async () => {
    panel();
    fireEvent.click(screen.getByRole("button", { name: "Restaurar logo padrão" }));
    await waitFor(() => expect(mocks.update).toHaveBeenCalledWith({ logo_url: null, logo_path: null }));
  });
  it("salva os três textos principais", async () => {
    panel();
    fireEvent.change(screen.getByLabelText(/Título principal/), { target: { value: "Minhas Loterias da Sorte" } });
    fireEvent.change(screen.getByLabelText("Texto de destaque da Mega da Virada"), { target: { value: "Novo destaque da Mega da Virada." } });
    fireEvent.change(screen.getByLabelText("Frase da página de produtos"), { target: { value: "Uma nova frase para os produtos." } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar textos" }));
    await waitFor(() => expect(mocks.update).toHaveBeenCalledWith({
      hero_title: "Minhas Loterias da Sorte",
      mega_description: "Novo destaque da Mega da Virada.",
      products_tagline: "Uma nova frase para os produtos.",
    }));
    await screen.findByText("Textos salvos. As alterações serão exibidas para todos os visitantes.");
  });
  it("não oferece alterações a contas não administradoras", () => {
    panel(false);
    expect(screen.getByRole("alert")).toHaveTextContent("não tem permissão");
    expect(screen.queryByRole("button", { name: "Salvar logo por link" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Salvar textos" })).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Enviar imagem/)).not.toBeInTheDocument();
  });
});
