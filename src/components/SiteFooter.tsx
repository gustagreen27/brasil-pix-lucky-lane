import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { GAMES } from "@/lib/games";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm text-primary-foreground/70">
            Um simulador de loterias para se divertir: monte seus jogos, acompanhe sorteios e
            confira seus números. Nenhum dinheiro de verdade é usado.
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-widest text-gold">
            Jogos
          </h2>
          <ul className="space-y-2 text-sm">
            {GAMES.map((g) => (
              <li key={g.id}>
                <Link
                  to="/jogos/$gameId"
                  params={{ gameId: g.id }}
                  className="text-primary-foreground/80 hover:text-primary-foreground"
                >
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-widest text-gold">
            Atalhos
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/resultados" className="text-primary-foreground/80 hover:text-primary-foreground">
                Resultados
              </Link>
            </li>
            <li>
              <Link to="/conferir" className="text-primary-foreground/80 hover:text-primary-foreground">
                Conferir aposta
              </Link>
            </li>
            <li>
              <Link to="/minhas-apostas" className="text-primary-foreground/80 hover:text-primary-foreground">
                Minhas apostas
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-primary-foreground/60">
          Sorte Online é um projeto independente de entretenimento, sem vínculo com a CAIXA
          Econômica Federal ou com qualquer loteria oficial. Os sorteios, prêmios e ganhadores são
          simulados e não têm valor real. Jogue com responsabilidade e, para apostas de verdade,
          use somente os canais oficiais. Proibido para menores de 18 anos.
        </p>
      </div>
    </footer>
  );
}
