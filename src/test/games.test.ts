import { describe, expect, it } from "vitest";
import {
  betPrice,
  binom,
  countHits,
  drawNumbers,
  getDrawState,
  getGame,
} from "@/lib/games";

const mega = getGame("mega");
if (!mega) throw new Error("Jogo Mega 60 indisponível.");

describe("preço das apostas", () => {
  it("cobra o valor base na aposta simples e multiplica pelas combinações", () => {
    expect(betPrice(mega, 6)).toBe(5);
    expect(betPrice(mega, 7)).toBe(35);
    expect(betPrice(mega, 15)).toBe(5 * binom(15, 6));
  });

  it("não cobra aposta fora do limite de dezenas", () => {
    expect(betPrice(mega, 5)).toBe(0);
    expect(betPrice(mega, 16)).toBe(0);
  });
});

describe("sorteios", () => {
  it("sorteia sempre as mesmas dezenas para o mesmo concurso", () => {
    expect(drawNumbers(mega, 2900)).toEqual(drawNumbers(mega, 2900));
  });

  it("sorteia a quantidade certa de dezenas únicas dentro do volante", () => {
    const nums = drawNumbers(mega, 2901);
    expect(nums).toHaveLength(6);
    expect(new Set(nums).size).toBe(6);
    expect(nums.every((n) => n >= 1 && n <= 60)).toBe(true);
  });

  it("conta os acertos de uma aposta", () => {
    expect(countHits([1, 2, 3, 4, 5, 6], [4, 5, 6, 7, 8, 9])).toBe(3);
  });

  it("considera o próximo concurso depois dos já realizados", () => {
    const state = getDrawState(mega, Date.UTC(2026, 5, 10, 12));
    expect(state.next.concurso).toBe((state.past[0]?.concurso ?? 0) + 1);
  });
});
