import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Ticket as TicketIcon, Trophy } from "lucide-react";
import { DrawBalls } from "@/components/NumberBall";
import {
  Button,
} from "@/components/ui/button";
import {
  countHits,
  drawDate,
  drawNumbers,
  drawResults,
  formatBRL,
  formatDate,
  getGame,
  isDrawn,
  tierForHits,
} from "@/lib/games";
import { clearTickets, useTickets, type Ticket } from "@/lib/store";

export const Route = createFileRoute("/minhas-apostas")({
  head: () => ({
    meta: [
      { title: "Minhas apostas | Sorte Online" },
      {
        name: "description",
        content: "Acompanhe seus bilhetes simulados e veja quantas dezenas você acertou quando o sorteio acontece.",
      },
      { property: "og:title", content: "Minhas apostas | Sorte Online" },
      { property: "og:description", content: "Acompanhe seus bilhetes e confira os resultados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MyBetsPage,
});

function TicketCard({ ticket }: { ticket: Ticket }) {
  const game = getGame(ticket.gameId);
  if (!game) return null;
  const drawn = isDrawn(game, ticket.concurso);
  const date = drawDate(game, ticket.concurso);
  const numbers = drawn ? drawNumbers(game, ticket.concurso) : [];
  const hits = drawn ? countHits(ticket.numbers, numbers) : 0;
  const tier = drawn ? tierForHits(game, hits) : undefined;
  const result = tier ? drawResults(game, ticket.concurso).find((r) => r.tier.hits === tier.hits) : undefined;
  const hitSet = new Set(numbers);

  return (
    <li data-game={game.id} className="overflow-hidden rounded-3xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-game px-5 py-3 text-game-foreground">
        <h2 className="font-display text-lg font-extrabold">{game.name}</h2>
        <span className="text-sm font-bold">
          Concurso {ticket.concurso}
          {date ? ` · ${formatDate(date)}` : ""}
        </span>
      </div>
      <div className="space-y-4 p-5">
        <DrawBalls numbers={ticket.numbers} size="sm" hitSet={drawn ? hitSet : undefined} />
        {drawn ? (
          <div className="space-y-3 border-t border-border pt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Sorteadas</p>
            <DrawBalls numbers={numbers} size="sm" />
            <p className="font-display text-2xl font-extrabold">
              {hits} {hits === 1 ? "acerto" : "acertos"}
            </p>
            {tier && result ? (
              <p className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-gold-foreground">
                <Trophy className="size-4" aria-hidden="true" />
                {tier.label}
                {result.prize !== null ? ` — ${formatBRL(result.prize)} (simulado)` : " — prêmio acumulado"}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">Sem prêmio desta vez.</p>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <p className="inline-flex items-center gap-2 text-sm font-bold">
              <Clock className="size-4" aria-hidden="true" /> Aguardando sorteio
            </p>
            <Link
              to="/conferir"
              search={{ jogo: game.id, numeros: ticket.numbers.join(",") }}
              className="text-sm font-bold text-primary hover:underline"
            >
              Testar com o último sorteio
            </Link>
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Bilhete {ticket.code} · {formatBRL(ticket.price)}
        </p>
      </div>
    </li>
  );
}

function MyBetsPage() {
  const tickets = useTickets();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-extrabold md:text-5xl">Minhas apostas</h1>
        {tickets.length > 0 && (
          <Button type="button" variant="outline" className="rounded-full" onClick={clearTickets}>
            Limpar histórico
          </Button>
        )}
      </div>
      {tickets.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
          <TicketIcon className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-bold">Você ainda não tem bilhetes</h2>
          <p className="mt-1 text-muted-foreground">Finalize uma compra simulada para vê-los aqui.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/" hash="jogos">Escolher um jogo</Link>
          </Button>
        </div>
      ) : (
        <ul className="mt-8 space-y-5">
          {tickets.map((t) => (
            <TicketCard key={t.id} ticket={t} />
          ))}
        </ul>
      )}
    </div>
  );
}
