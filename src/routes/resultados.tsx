import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { z } from "zod";
import { DrawBalls } from "@/components/NumberBall";
import {
  drawNumbers,
  drawResults,
  estimatedPrize,
  formatBRL,
  formatDate,
  formatInt,
  formatMillions,
  getDrawState,
  getGame,
  GAMES,
  weekdayName,
} from "@/lib/games";

const searchSchema = z.object({
  jogo: z.string().optional(),
  concurso: z.number().optional(),
});

export const Route = createFileRoute("/resultados")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Resultados dos sorteios | Sorte Online" },
      {
        name: "description",
        content:
          "Veja as dezenas sorteadas, o número de ganhadores e o prêmio de cada faixa em todos os concursos simulados do Sorte Online.",
      },
      { property: "og:title", content: "Resultados dos sorteios | Sorte Online" },
      { property: "og:description", content: "Dezenas sorteadas, ganhadores e prêmios de cada concurso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  const search = Route.useSearch();
  const game = (search.jogo ? getGame(search.jogo) : undefined) ?? GAMES[0];
  if (!game) throw new Error("Jogo indisponível.");
  const { past, next } = getDrawState(game);
  const draw = past.find((d) => d.concurso === search.concurso) ?? past[0];
  const recent = past.slice(0, 15);

  return (
    <div data-game={game.id} className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">Resultados</h1>
      <nav aria-label="Escolha o jogo" className="mt-6 flex flex-wrap gap-2">
        {GAMES.map((g) => (
          <Link
            key={g.id}
            to="/resultados"
            search={{ jogo: g.id }}
            data-game={g.id}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-bold transition-colors hover:border-game"
            activeProps={{ className: "" }}
            aria-current={g.id === game.id ? "page" : undefined}
            style={
              g.id === game.id
                ? { background: "var(--game)", color: "var(--game-foreground)", borderColor: "var(--game)" }
                : undefined
            }
          >
            {g.name}
          </Link>
        ))}
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <section className="space-y-6">
          {draw && (
            <article className="overflow-hidden rounded-3xl border border-border bg-card">
              <header className="bg-game px-6 py-5 text-game-foreground">
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">{game.name}</p>
                <h2 className="font-display text-3xl font-extrabold">Concurso {draw.concurso}</h2>
                <p className="mt-1 text-sm opacity-90">
                  {weekdayName(draw.date)}, {formatDate(draw.date)}
                </p>
              </header>
              <div className="space-y-6 p-6">
                <DrawBalls numbers={drawNumbers(game, draw.concurso)} size="lg" pop key={`${game.id}-${draw.concurso}`} />
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">Premiação do concurso {draw.concurso}</caption>
                    <thead>
                      <tr className="border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
                        <th scope="col" className="py-2 pr-4 font-bold">Faixa</th>
                        <th scope="col" className="py-2 pr-4 text-right font-bold">Ganhadores</th>
                        <th scope="col" className="py-2 text-right font-bold">Prêmio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {drawResults(game, draw.concurso).map((r) => (
                        <tr key={r.tier.hits} className="border-b border-border/60 last:border-0">
                          <th scope="row" className="py-3 pr-4 font-bold">
                            {r.tier.label}
                          </th>
                          <td className="py-3 pr-4 text-right tabular-nums">
                            {r.winners === 0 ? "Nenhum" : formatInt(r.winners)}
                          </td>
                          <td className="py-3 text-right font-bold tabular-nums">
                            {r.prize === null ? (
                              <span className="rounded-full bg-gold px-2.5 py-0.5 text-gold-foreground">Acumulou</span>
                            ) : (
                              formatBRL(r.prize)
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground">
                  Ganhadores e valores simulados, apenas para diversão.
                </p>
              </div>
            </article>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-primary p-6 text-primary-foreground">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold">
                <CalendarDays className="size-4" aria-hidden="true" /> Próximo concurso
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold">
                {next.concurso} · {weekdayName(next.date)}, {formatDate(next.date)}
              </p>
              <p className="text-sm text-primary-foreground/80">
                Prêmio estimado: {formatMillions(estimatedPrize(game, next.concurso))}
              </p>
            </div>
            <Link
              to="/jogos/$gameId"
              params={{ gameId: game.id }}
              className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-gold-foreground hover:bg-gold/90"
            >
              Apostar na {game.name}
            </Link>
          </div>
        </section>

        <aside aria-label="Concursos anteriores">
          <h2 className="mb-3 font-display text-xl font-extrabold">Concursos anteriores</h2>
          <ul className="space-y-2">
            {recent.map((d) => {
              const active = draw?.concurso === d.concurso;
              return (
                <li key={d.concurso}>
                  <Link
                    to="/resultados"
                    search={{ jogo: game.id, concurso: d.concurso }}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition-colors ${
                      active ? "border-game bg-game text-game-foreground" : "border-border bg-card hover:border-game"
                    }`}
                  >
                    <span className="font-bold">Concurso {d.concurso}</span>
                    <span className={active ? "opacity-90" : "text-muted-foreground"}>{formatDate(d.date)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
