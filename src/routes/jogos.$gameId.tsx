import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Eraser, ShoppingCart, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { MegaViradaPage } from "@/components/MegaViradaPage";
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
  betPrice,
  drawNumbers,
  estimatedPrize,
  formatBRL,
  formatDate,
  formatMillions,
  getDrawState,
  getGame,
  GAMES,
  randomPick,
  weekdayName,
  type Game,
} from "@/lib/games";
import { addToCart, useCart } from "@/lib/store";

export const Route = createFileRoute("/jogos/$gameId")({
  beforeLoad: ({ params }) => {
    if (!getGame(params.gameId)) throw notFound();
  },
  head: ({ params }) => {
    const game = getGame(params.gameId);
    const name = game?.id === "mega" ? "Mega da Virada" : game?.name ?? "Jogo";
    const description = game?.id === "mega"
      ? "Preencha sua aposta da Mega da Virada, use a Surpresinha e acompanhe o concurso 3100 no Sorte Online."
      : game
        ? `Marque seu volante da ${game.name}: ${game.rules[0] ?? ""} Use a Surpresinha e veja o valor da aposta na hora.`
        : "Marque seu volante no Sorte Online.";
    return {
      meta: [
        { title: `${name} — faça sua aposta | Sorte Online` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} — faça sua aposta | Sorte Online` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: GamePage,
});

function GamePage() {
  const { gameId } = Route.useParams();
  const game = getGame(gameId);
  if (!game) throw notFound();
  return game.id === "mega" ? <MegaViradaPage game={game} /> : <Picker key={game.id} game={game} />;
}

function Picker({ game }: { game: Game }) {
  const navigate = useNavigate();
  const cart = useCart();
  const [selected, setSelected] = useState<number[]>([]);
  const [qty, setQty] = useState(game.minPick);
  const { next, past } = getDrawState(game);
  const last = past[0];
  const price = betPrice(game, selected.length);
  const ready = selected.length >= game.minPick;
  const fixed = game.minPick === game.maxPick;

  function toggle(n: number) {
    setSelected((cur) =>
      cur.includes(n)
        ? cur.filter((x) => x !== n)
        : cur.length < game.maxPick
          ? [...cur, n].sort((a, b) => a - b)
          : cur,
    );
  }

  function add() {
    if (!ready) return;
    addToCart({ gameId: game.id, numbers: selected, price });
    setSelected([]);
    toast.success(`Aposta da ${game.name} adicionada ao carrinho`, {
      action: { label: "Ver carrinho", onClick: () => void navigate({ to: "/carrinho" }) },
    });
  }

  const options = Array.from({ length: game.maxPick - game.minPick + 1 }, (_, i) => game.minPick + i);

  return (
    <div data-game={game.id}>
      <section className="bg-game text-game-foreground">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <nav aria-label="Jogos" className="mb-6 flex flex-wrap gap-2">
            {GAMES.map((g) => (
              <Link
                key={g.id}
                to="/jogos/$gameId"
                params={{ gameId: g.id }}
                className="rounded-full border border-current/30 px-4 py-1.5 text-sm font-bold opacity-75 transition-opacity hover:opacity-100"
                activeProps={{ className: "!bg-card !text-foreground !opacity-100 !border-transparent" }}
              >
                {g.name}
              </Link>
            ))}
          </nav>
          <h1 className="font-display text-4xl font-extrabold md:text-6xl">{game.name}</h1>
          <p className="mt-2 max-w-xl text-lg opacity-90">{game.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden="true" />
              Concurso {next.concurso} · {weekdayName(next.date)}, {formatDate(next.date)}
            </span>
            <span className="inline-flex items-center gap-2 font-bold">
              <Sparkles className="size-4" aria-hidden="true" />
              Prêmio estimado: {formatMillions(estimatedPrize(game, next.concurso))}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_22rem]">
        <section aria-labelledby="volante">
          <h2 id="volante" className="font-display text-2xl font-extrabold">
            Marque seu volante
          </h2>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">
            {fixed
              ? `Escolha exatamente ${game.minPick} dezenas.`
              : `Escolha de ${game.minPick} a ${game.maxPick} dezenas.`}
          </p>
          <div className={`rounded-3xl border border-border bg-card p-4 sm:p-6 ${game.cols <= 7 ? "max-w-xl" : ""}`}>
            <NumberGrid
              game={game}
              selected={selected}
              onToggle={toggle}
              maxed={selected.length >= game.maxPick}
            />
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl font-extrabold">Regras e prêmios</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
              {game.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {game.tiers.map((t) => (
                <span key={t.hits} className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Resumo da aposta">
          <div className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-lg">
            <div>
              <h2 className="font-display text-xl font-extrabold">Sua aposta</h2>
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {selected.length} de {fixed ? game.minPick : `${game.minPick}–${game.maxPick}`} dezenas
              </p>
            </div>

            <div className="flex min-h-[3rem] flex-wrap gap-1.5">
              {selected.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nenhuma dezena marcada ainda.</p>
              ) : (
                selected.map((n) => <NumberBall key={n} n={n} size="sm" state="selected" />)
              )}
            </div>

            {!fixed && (
              <div className="space-y-2">
                <label htmlFor="qty" className="text-sm font-bold">
                  Quantidade para a Surpresinha
                </label>
                <Select value={String(qty)} onValueChange={(v) => setQty(Number(v))}>
                  <SelectTrigger id="qty" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((o) => (
                      <SelectItem key={o} value={String(o)}>
                        {o} dezenas — {formatBRL(betPrice(game, o))}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="secondary"
                className="rounded-full"
                onClick={() => setSelected(randomPick(game, qty))}
              >
                <Wand2 className="mr-1.5 size-4" aria-hidden="true" />
                Surpresinha
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="rounded-full"
                disabled={selected.length === 0}
                onClick={() => setSelected([])}
              >
                <Eraser className="mr-1.5 size-4" aria-hidden="true" />
                Limpar
              </Button>
            </div>
            {!fixed && selected.length > 0 && selected.length < qty && (
              <Button
                type="button"
                variant="outline"
                className="w-full rounded-full"
                onClick={() => setSelected(randomPick(game, qty, selected))}
              >
                Completar até {qty} dezenas
              </Button>
            )}

            <div className="flex items-end justify-between border-t border-border pt-4">
              <span className="text-sm text-muted-foreground">Valor da aposta</span>
              <span className="font-display text-3xl font-extrabold">
                {ready ? formatBRL(price) : formatBRL(0)}
              </span>
            </div>

            <Button
              type="button"
              size="lg"
              disabled={!ready}
              onClick={add}
              className="h-12 w-full rounded-full bg-game text-base font-bold text-game-foreground hover:bg-game/90"
            >
              <ShoppingCart className="mr-2 size-4" aria-hidden="true" />
              Adicionar ao carrinho
            </Button>
            {!ready && selected.length > 0 && (
              <p className="text-center text-xs text-muted-foreground">
                Faltam {game.minPick - selected.length} dezenas para completar a aposta.
              </p>
            )}
            {cart.length > 0 && (
              <Link
                to="/carrinho"
                className="block text-center text-sm font-bold text-primary hover:underline"
              >
                Ir para o carrinho ({cart.length})
              </Link>
            )}
          </div>

          {last && (
            <div className="mt-5 rounded-3xl border border-border bg-card p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Último sorteio · concurso {last.concurso}
              </p>
              <div className="mt-3">
                <DrawBalls numbers={drawNumbers(game, last.concurso)} size="sm" />
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
