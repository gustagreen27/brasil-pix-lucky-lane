import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { getGame, type GameId } from "./games";

export interface Bet {
  id: string;
  gameId: GameId;
  numbers: number[];
  price: number;
}

export interface Ticket {
  id: string;
  code: string;
  gameId: GameId;
  numbers: number[];
  price: number;
  concurso: number;
  createdAt: number;
}

function isBet(value: unknown): value is Bet {
  return typeof value === "object" && value !== null
    && "id" in value && typeof value.id === "string"
    && "gameId" in value && typeof value.gameId === "string" && getGame(value.gameId) !== undefined
    && "price" in value && typeof value.price === "number"
    && "numbers" in value && Array.isArray(value.numbers)
    && value.numbers.every((number: unknown) => typeof number === "number");
}

function isTicket(value: unknown): value is Ticket {
  return isBet(value)
    && "code" in value && typeof value.code === "string"
    && "concurso" in value && typeof value.concurso === "number"
    && "createdAt" in value && typeof value.createdAt === "number";
}

let guestSession: Promise<string> | undefined;

async function visitorId(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  if (data.session) return data.session.user.id;
  guestSession ??= supabase.auth.signInAnonymously().then(({ data: result, error }) => {
    if (error || !result.user) throw new Error("Não foi possível salvar seu carrinho. Tente novamente.");
    return result.user.id;
  }).finally(() => { guestSession = undefined; });
  return guestSession;
}

function createStore<T>(key: string, empty: T[], isItem: (value: unknown) => value is T) {
  let cache: T[] = empty;
  let loaded = false;
  let revision = 0;
  let pending = Promise.resolve();
  const listeners = new Set<() => void>();

  function read(): T[] {
    return cache;
  }

  async function load() {
    const currentRevision = revision;
    const { data } = await supabase.auth.getSession();
    if (!data.session) return;
    const result = await supabase.from("simulation_states").select("items")
      .eq("user_id", data.session.user.id).eq("storage_key", key).maybeSingle();
    if (result.error) throw new Error("Não foi possível recuperar suas apostas. Recarregue para tentar novamente.");
    if (revision !== currentRevision) return;
    const items = result.data?.items;
    cache = Array.isArray(items) ? (items as unknown[]).filter(isItem) : empty;
    emit();
  }

  function emit() {
    listeners.forEach((l) => l());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_OUT" && !(event === "SIGNED_IN" && session && !session.user.is_anonymous)) return;
      revision++;
      cache = empty;
      emit();
      if (session) queueMicrotask(() => { load().catch(() => toast.error("Não foi possível recuperar suas apostas.")); });
    });
    if (!loaded) {
      loaded = true;
      load().catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Não foi possível recuperar suas apostas."));
    }
    return () => { listeners.delete(listener); authListener.subscription.unsubscribe(); };
  }

  function set(value: T[]) {
    cache = value;
    loaded = true;
    revision++;
    emit();
    const items = JSON.parse(JSON.stringify(value)) as Json[];
    const owner = visitorId();
    pending = pending.then(async () => {
      const userId = await owner;
      const result = await supabase.from("simulation_states").upsert({ user_id: userId, storage_key: key, items });
      if (result.error) throw new Error("Não foi possível salvar suas apostas. Tente novamente antes de sair da página.");
    }).catch((error: unknown) => {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar suas apostas.");
    });
  }

  function useValue(): T[] {
    return useSyncExternalStore(subscribe, read, () => empty);
  }

  return { read, set, useValue };
}

const EMPTY_BETS: Bet[] = [];
const EMPTY_TICKETS: Ticket[] = [];

const cartStore = createStore("cart", EMPTY_BETS, isBet);
const ticketStore = createStore("tickets", EMPTY_TICKETS, isTicket);

export const useCart = cartStore.useValue;
export const useTickets = ticketStore.useValue;

export function addToCart(bet: Omit<Bet, "id">) {
  cartStore.set([...cartStore.read(), { ...bet, id: crypto.randomUUID() }]);
}

export function removeFromCart(id: string) {
  cartStore.set(cartStore.read().filter((b) => b.id !== id));
}

export function clearCart() {
  cartStore.set(EMPTY_BETS);
}

function ticketCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

/** Transforma as apostas do carrinho em bilhetes simulados para o próximo concurso de cada jogo. */
export function checkout(nextConcurso: (gameId: GameId) => number): Ticket[] {
  const now = Date.now();
  const created: Ticket[] = cartStore.read().map((b) => ({
    id: crypto.randomUUID(),
    code: ticketCode(),
    gameId: b.gameId,
    numbers: b.numbers,
    price: b.price,
    concurso: nextConcurso(b.gameId),
    createdAt: now,
  }));
  ticketStore.set([...created, ...ticketStore.read()]);
  cartStore.set(EMPTY_BETS);
  return created;
}

export function clearTickets() {
  ticketStore.set(EMPTY_TICKETS);
}
