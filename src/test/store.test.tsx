import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  upsert: vi.fn().mockResolvedValue({ error: null }),
  session: vi.fn().mockResolvedValue({ data: { session: { user: { id: "visitor-1" } } } }),
  maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
  toast: vi.fn(),
}));
vi.mock("sonner", () => ({ toast: { error: mocks.toast } }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  auth: { getSession: mocks.session, onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }) },
  from: () => ({ upsert: mocks.upsert, select: () => ({ eq: () => ({ eq: () => ({ maybeSingle: mocks.maybeSingle }) }) }) }),
} }));

describe("carrinho demonstrativo no Cloud", () => {
  beforeEach(() => { vi.resetModules(); vi.clearAllMocks(); });
  it("salva a aposta somente para o visitante atual e permite removê-la", async () => {
    const store = await import("@/lib/store");
    const { result } = renderHook(() => store.useCart());
    act(() => store.addToCart({ gameId: "mega", numbers: [1, 2, 3, 4, 5, 6], price: 6 }));
    await waitFor(() => expect(mocks.upsert).toHaveBeenCalledWith(expect.objectContaining({ user_id: "visitor-1", storage_key: "cart", items: [expect.objectContaining({ price: 6, numbers: [1, 2, 3, 4, 5, 6] })] })));
    expect(result.current).toHaveLength(1);
    act(() => store.removeFromCart(result.current[0]!.id));
    await waitFor(() => expect(mocks.upsert).toHaveBeenLastCalledWith({ user_id: "visitor-1", storage_key: "cart", items: [] }));
    expect(result.current).toHaveLength(0);
  });
  it("informa quando não consegue salvar", async () => {
    mocks.upsert.mockResolvedValueOnce({ error: { message: "offline" } });
    const store = await import("@/lib/store");
    store.addToCart({ gameId: "mega", numbers: [1, 2, 3, 4, 5, 6], price: 6 });
    await waitFor(() => expect(mocks.toast).toHaveBeenCalledWith("Não foi possível salvar suas apostas. Tente novamente antes de sair da página."));
  });
});