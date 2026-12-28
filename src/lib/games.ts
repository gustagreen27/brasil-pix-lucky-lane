export type GameId = "mega" | "quina" | "facil" | "sorte" | "mania";

export interface Tier {
  hits: number;
  label: string;
  /** Faixa de ganhadores simulados (min, max). A faixa principal usa o prêmio estimado. */
  winners: [number, number];
  /** Prêmio simulado por ganhador, em reais (min, max). Ignorado na faixa principal. */
  prize: [number, number];
}

export interface Game {
  id: GameId;
  name: string;
  tagline: string;
  pool: number;
  /** Primeira dezena do volante: 0 ou 1. */
  first: 0 | 1;
  minPick: number;
  maxPick: number;
  drawCount: number;
  basePrice: number;
  /** Dias da semana dos sorteios (0 = domingo). */
  drawWeekdays: number[];
  refConcurso: number;
  /** Prêmio estimado, em milhões de reais (min, max). */
  estimate: [number, number];
  cols: number;
  tiers: Tier[];
  rules: string[];
}

export const GAMES: Game[] = [
  {
    id: "mega",
    name: "Mega 60",
    tagline: "Seis dezenas e a chance de uma virada de vida.",
    pool: 60,
    first: 1,
    minPick: 6,
    maxPick: 15,
    drawCount: 6,
    basePrice: 5,
    drawWeekdays: [2, 4, 6],
    refConcurso: 2800,
    estimate: [3, 120],
    cols: 10,
    tiers: [
      { hits: 6, label: "Sena", winners: [0, 3], prize: [0, 0] },
      { hits: 5, label: "Quina", winners: [30, 160], prize: [30000, 90000] },
      { hits: 4, label: "Quadra", winners: [2500, 6500], prize: [700, 1400] },
    ],
    rules: [
      "Escolha de 6 a 15 dezenas entre 01 e 60.",
      "São sorteadas 6 dezenas, três vezes por semana.",
      "Prêmios para quem acerta 4, 5 ou 6 dezenas.",
      "Quanto mais dezenas marcadas, mais combinações e maior o valor da aposta.",
    ],
  },
  {
    id: "quina",
    name: "Quina 80",
    tagline: "Cinco dezenas, sorteio de segunda a sábado.",
    pool: 80,
    first: 1,
    minPick: 5,
    maxPick: 15,
    drawCount: 5,
    basePrice: 2.5,
    drawWeekdays: [1, 2, 3, 4, 5, 6],
    refConcurso: 6500,
    estimate: [1, 25],
    cols: 10,
    tiers: [
      { hits: 5, label: "Quina", winners: [0, 2], prize: [0, 0] },
      { hits: 4, label: "Quadra", winners: [40, 120], prize: [5000, 12000] },
      { hits: 3, label: "Terno", winners: [2500, 6500], prize: [80, 200] },
      { hits: 2, label: "Duque", winners: [60000, 120000], prize: [3, 6] },
    ],
    rules: [
      "Escolha de 5 a 15 dezenas entre 01 e 80.",
      "São sorteadas 5 dezenas, de segunda a sábado.",
      "Prêmios para quem acerta 2, 3, 4 ou 5 dezenas.",
      "Aposta simples a partir de R$ 2,50.",
    ],
  },
  {
    id: "facil",
    name: "Fácil 25",
    tagline: "Marque 15 de 25 dezenas e ganhe acertando 11.",
    pool: 25,
    first: 1,
    minPick: 15,
    maxPick: 20,
    drawCount: 15,
    basePrice: 3,
    drawWeekdays: [1, 2, 3, 4, 5, 6],
    refConcurso: 3200,
    estimate: [1.5, 12],
    cols: 5,
    tiers: [
      { hits: 15, label: "15 acertos", winners: [0, 3], prize: [0, 0] },
      { hits: 14, label: "14 acertos", winners: [200, 500], prize: [1200, 2200] },
      { hits: 13, label: "13 acertos", winners: [6000, 14000], prize: [25, 35] },
      { hits: 12, label: "12 acertos", winners: [60000, 110000], prize: [10, 10] },
      { hits: 11, label: "11 acertos", winners: [300000, 500000], prize: [5, 5] },
    ],
    rules: [
      "Escolha de 15 a 20 dezenas entre 01 e 25.",
      "São sorteadas 15 dezenas, de segunda a sábado.",
      "Prêmios para quem acerta de 11 a 15 dezenas.",
      "A aposta mais fácil de acertar: grandes chances de prêmio.",
    ],
  },
  {
    id: "sorte",
    name: "Dia 31",
    tagline: "Sete dezenas entre 31 — a sorte do seu dia.",
    pool: 31,
    first: 1,
    minPick: 7,
    maxPick: 15,
    drawCount: 7,
    basePrice: 2.5,
    drawWeekdays: [2, 4, 6],
    refConcurso: 1100,
    estimate: [0.5, 6],
    cols: 7,
    tiers: [
      { hits: 7, label: "7 acertos", winners: [0, 2], prize: [0, 0] },
      { hits: 6, label: "6 acertos", winners: [30, 90], prize: [800, 2500] },
      { hits: 5, label: "5 acertos", winners: [1500, 3500], prize: [20, 40] },
      { hits: 4, label: "4 acertos", winners: [20000, 45000], prize: [4, 5] },
    ],
    rules: [
      "Escolha de 7 a 15 dezenas entre 01 e 31.",
      "São sorteadas 7 dezenas, três vezes por semana.",
      "Prêmios para quem acerta de 4 a 7 dezenas.",
      "Ideal para quem gosta de datas especiais.",
    ],
  },
  {
    id: "mania",
    name: "Maníaca 100",
    tagline: "Marque 50 dezenas e ganhe até sem acertar nenhuma.",
    pool: 100,
    first: 0,
    minPick: 50,
    maxPick: 50,
    drawCount: 20,
    basePrice: 3,
    drawWeekdays: [2, 5],
    refConcurso: 2500,
    estimate: [0.5, 8],
    cols: 10,
    tiers: [
      { hits: 20, label: "20 acertos", winners: [0, 2], prize: [0, 0] },
      { hits: 19, label: "19 acertos", winners: [5, 25], prize: [30000, 80000] },
      { hits: 18, label: "18 acertos", winners: [100, 300], prize: [1000, 3000] },
      { hits: 17, label: "17 acertos", winners: [800, 2000], prize: [100, 300] },
      { hits: 16, label: "16 acertos", winners: [5000, 10000], prize: [10, 30] },
      { hits: 0, label: "Nenhum acerto", winners: [1, 6], prize: [30000, 80000] },
    ],
    rules: [
      "Escolha exatamente 50 dezenas entre 00 e 99.",
      "São sorteadas 20 dezenas, às terças e sextas.",
      "Prêmios para 16 a 20 acertos — e também para quem não acerta nenhuma.",
      "Use a Surpresinha para preencher o volante rapidamente.",
    ],
  },
];

export function getGame(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}

export function binom(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  const kk = Math.min(k, n - k);
  for (let i = 1; i <= kk; i++) {
    r = (r * (n - kk + i)) / i;
  }
  return Math.round(r);
}

export function betPrice(game: Game, count: number): number {
  if (count < game.minPick || count > game.maxPick) return 0;
  return Math.round(game.basePrice * binom(count, game.minPick) * 100) / 100;
}

export function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export function formatBRL(value: number): string {
  const [int = "0", dec = "00"] = value.toFixed(2).split(".");
  return `R$ ${int.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${dec}`;
}

export function formatMillions(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  const text = String(rounded).replace(".", ",");
  return `R$ ${text} ${rounded === 1 ? "milhão" : "milhões"}`;
}

export function formatInt(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/* ---------- Aleatoriedade determinística ---------- */

function hashString(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function range(game: Game): number[] {
  return Array.from({ length: game.pool }, (_, i) => i + game.first);
}

/** Dezenas sorteadas de um concurso — sempre as mesmas para o mesmo concurso. */
export function drawNumbers(game: Game, concurso: number): number[] {
  const rnd = mulberry32(hashString(`${game.id}:${concurso}`));
  const pool = range(game);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const a = pool[i];
    const b = pool[j];
    if (a === undefined || b === undefined) continue;
    pool[i] = b;
    pool[j] = a;
  }
  return pool.slice(0, game.drawCount).sort((a, b) => a - b);
}

/** Surpresinha: dezenas aleatórias (a cada chamada, diferentes). */
export function randomPick(game: Game, count: number, keep: number[] = []): number[] {
  const chosen = new Set(keep);
  const pool = range(game).filter((n) => !chosen.has(n));
  while (chosen.size < count && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    const [n] = pool.splice(idx, 1);
    if (n !== undefined) chosen.add(n);
  }
  return [...chosen].sort((a, b) => a - b);
}

/* ---------- Calendário de sorteios ---------- */

export interface Draw {
  concurso: number;
  /** Meia-noite UTC do dia do sorteio. */
  date: number;
}

const DAY = 86_400_000;
const REF_DATE = Date.UTC(2025, 0, 1);
/** Sorteios acontecem às 20h no horário de Brasília (23h UTC). */
const DRAW_HOUR_MS = 23 * 3_600_000;

const scheduleCache = new Map<string, Draw[]>();

function schedule(game: Game, dayIndex: number): Draw[] {
  const key = `${game.id}:${dayIndex}`;
  const cached = scheduleCache.get(key);
  if (cached) return cached;
  const list: Draw[] = [];
  let concurso = game.refConcurso;
  for (let d = REF_DATE; d <= dayIndex * DAY + 30 * DAY; d += DAY) {
    if (game.drawWeekdays.includes(new Date(d).getUTCDay())) {
      list.push({ concurso, date: d });
      concurso++;
    }
  }
  scheduleCache.set(key, list);
  return list;
}

export interface DrawState {
  /** Sorteios já realizados, do mais recente para o mais antigo. */
  past: Draw[];
  next: Draw;
}

export function getDrawState(game: Game, now: number = Date.now()): DrawState {
  const dayIndex = Math.floor(now / DAY);
  const all = schedule(game, dayIndex);
  let firstFuture = all.findIndex((d) => d.date + DRAW_HOUR_MS > now);
  if (firstFuture < 0) firstFuture = all.length - 1;
  const past = all.slice(0, firstFuture).reverse();
  const next = all[firstFuture];
  if (!next) throw new Error("Calendário de sorteios indisponível.");
  return { past, next };
}

export function isDrawn(game: Game, concurso: number, now: number = Date.now()): boolean {
  const { next } = getDrawState(game, now);
  return concurso < next.concurso;
}

export function drawDate(game: Game, concurso: number, now: number = Date.now()): number | null {
  const all = schedule(game, Math.floor(now / DAY));
  return all.find((d) => d.concurso === concurso)?.date ?? null;
}

const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

export function formatDate(ms: number): string {
  const d = new Date(ms);
  return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}

export function formatShortDate(ms: number): string {
  const d = new Date(ms);
  return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}`;
}

export function weekdayName(ms: number): string {
  return WEEKDAYS[new Date(ms).getUTCDay()] ?? "";
}

/* ---------- Prêmios simulados ---------- */

export function estimatedPrize(game: Game, concurso: number): number {
  const rnd = mulberry32(hashString(`est:${game.id}:${concurso}`));
  const [min, max] = game.estimate;
  const skew = rnd() ** 2.2;
  return Math.round((min + (max - min) * skew) * 10) / 10;
}

export interface TierResult {
  tier: Tier;
  winners: number;
  /** Prêmio por ganhador em reais; null quando a faixa principal acumulou. */
  prize: number | null;
}

export function drawResults(game: Game, concurso: number): TierResult[] {
  const rnd = mulberry32(hashString(`tiers:${game.id}:${concurso}`));
  const estimate = estimatedPrize(game, concurso) * 1_000_000;
  return game.tiers.map((tier, index) => {
    const [wMin, wMax] = tier.winners;
    if (index === 0) {
      const winners = rnd() < 0.55 ? 0 : Math.max(1, wMin + Math.floor(rnd() * (wMax - wMin + 1)));
      return { tier, winners, prize: winners === 0 ? null : estimate / winners };
    }
    const winners = wMin + Math.floor(rnd() * (wMax - wMin + 1));
    const [pMin, pMax] = tier.prize;
    const prize = Math.round((pMin + rnd() * (pMax - pMin)) * 100) / 100;
    return { tier, winners, prize };
  });
}

export function countHits(numbers: number[], drawn: number[]): number {
  const set = new Set(drawn);
  return numbers.filter((n) => set.has(n)).length;
}

export function tierForHits(game: Game, hits: number): Tier | undefined {
  return game.tiers.find((t) => t.hits === hits);
}
