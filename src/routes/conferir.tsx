import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { DrawBalls, NumberBall } from "@/components/NumberBall";
import { NumberGrid } from "@/components/NumberGrid";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  countHits,
  drawNumbers,
  drawResults,
  formatBRL,
  formatDate,
  getDrawState,
  getGame,
  GAMES,
  tierForHits,
  type Game,
} from "@/lib/games";

const searchSchema = z.object({
  jogo: z.string().optional(),
  concurso: z.number().optional(),
  numeros: z.string().optional(),
});

export const Route = createFileRoute("/conferir")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Conferir aposta | Sorte Online" },
      {
        name: "description",
        content: "Marque suas dezenas, escolha o concurso e descubra na hora quantos números você acertou.",
      },
      { property: "og:title", content: "Conferir aposta | Sorte Online" },
      { property: "og:description", content: "Descubra quantas dezenas você acertou em qualquer concurso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckPage,
});

function parseNumbers(game: Game, raw: string | undefined): number[] {
  if (!raw) return [];
  const max = game.pool - 1 + game.first;
  return [
    ...new Set(
      raw
        .split(",")
        .map(Number)
        .filter((n) => Number.isInteger(n) && n >= game.first && n <= max),
    ),
  ]
    .sort((a, b) => a - b)
    .slice(0, game.maxPick);
}

function CheckPage() {
  const search = Route.useSearch();
  const game = (search.jogo ? getGame(search.jogo) : undefined) ?? GAMES[0];
  if (!game) throw new Error("Jogo indisponível.");
  return (
    <div data-game={game.id} className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">Conferir aposta</h1>
      <p className="mt-2 text-muted-foreground">Marque as dezenas do seu jogo e escolha o concurso.</p>
      <nav aria-label="Escolha o jogo" className="mt-6 flex flex-wrap gap-2">
        {GAMES.map((g) => (
          <Link
            key={g.id}
            to="/conferir"
            search={{ jogo: g.id }}
            aria-current={g.id === game.id ? "page" : undefined}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-bold transition-colors hover:border-foreground"
            style={
              g.id === game.id
                ? { background: `var(--game-${g.id})`, color: g.id === "sorte" ? "oklch(0.25 0.05 80)" : "oklch(0.985 0.004 92)", borderColor: `var(--game-${g.id})` }
                : undefined
            }
          >
            {g.name}
          </Link>
        ))}
      </nav>
      <Checker
        key={`${game.id}-${search.numeros ?? ""}-${search.concurso ?? ""}`}
        game={game}
        initialNumbers={parseNumbers(game, search.numeros)}
        initialConcurso={search.concurso}
      />
    </div>
  );
}

function Checker({
  game,
  initialNumbers,
  initialConcurso,
}: {
  game: Game;
  initialNumbers: number[];
  initialConcurso: number | undefined;
}) {
  const { past } = getDrawState(game);
  const recent = past.slice(0, 20);
  const [selected, setSelected] = useState<number[]>(initialNumbers);
  const [concurso, setConcurso] = useState<number>(
    recent.find((d) => d.concurso === initialConcurso)?.concurso ?? recent[0]?.concurso ?? 0,
  );

  function toggle(n: number) {
    setSelected((cur) =>
      cur.includes(n)
        ? cur.filter((x) => x !== n)
        : cur.length < game.maxPick
          ? [...cur, n].sort((a, b) => a - b)
          : cur,
    );
  }

  const drawn = drawNumbers(game, concurso);
  const hits = countHits(selected, drawn);
  const tier = tierForHits(game, hits);
  const result = tier ? drawResults(game, concurso).find((r) => r.tier.hits === tier.hits) : undefined;
  const hitSet = new Set(selected);
  const draw = recent.find((d) => d.concurso === concurso);
  const ready = selected.length >= game.minPick;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem]">
      <section aria-label="Volante">
        <div className={`rounded-3xl border border-border bg-card p-4 sm:p-6 ${game.cols <= 7 ? "max-w-xl" : ""}`}>
          <NumberGrid game={game} selected={selected} onToggle={toggle} maxed={selected.length >= game.maxPick} />
        </div>
        <Button
          type="button"
          variant="ghost"
          className="mt-3"
          disabled={selected.length === 0}
          onClick={() => setSelected([])}
        >
          Limpar marcação
        </Button>
      </section>

      <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="Resultado da conferência">
        <div className="space-y-2 rounded-3xl border border-border bg-card p-6">
          <label htmlFor="concurso" className="text-sm font-bold">
            Concurso
          </label>
          <Select value={String(concurso)} onValueChange={(v) => setConcurso(Number(v))}>
            <SelectTrigger id="concurso" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {recent.map((d) => (
                <SelectItem key={d.concurso} value={String(d.concurso)}>
                  {d.concurso} · {formatDate(d.date)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="pt-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Dezenas sorteadas
          </p>
          <DrawBalls numbers={drawn} size="sm" hitSet={selected.length > 0 ? hitSet : undefined} />
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-lg" aria-live="polite">
          {selected.length === 0 ? (
            <p className="text-muted-foreground">Marque suas dezenas para ver o resultado.</p>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {selected.map((n) => (
                  <NumberBall key={n} n={n} size="sm" state={drawn.includes(n) ? "hit" : "miss"} />
                ))}
              </div>
              <p className="font-display text-3xl font-extrabold">
                {hits} {hits === 1 ? "acerto" : "acertos"}
              </p>
              {!ready && (
                <p className="text-sm text-muted-foreground">
                  Uma aposta válida da {game.name} tem pelo menos {game.minPick} dezenas.
                </p>
              )}
              {ready && tier && result ? (
                <p className="flex items-start gap-2 rounded-2xl bg-gold p-3 font-bold text-gold-foreground">
                  <Trophy className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <span>
                    Faixa {tier.label}
                    {result.prize !== null ? ` — ${formatBRL(result.prize)} (simulado)` : " — prêmio acumulado"}
                  </span>
                </p>
              ) : (
                ready && <p className="text-sm text-muted-foreground">Sem prêmio neste concurso. Tente de novo!</p>
              )}
              {draw && <p className="text-xs text-muted-foreground">Concurso {draw.concurso} · {formatDate(draw.date)}</p>}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
