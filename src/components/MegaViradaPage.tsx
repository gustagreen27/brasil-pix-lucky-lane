import { Link } from "@tanstack/react-router";
import { Check, Gift, LockKeyhole, Minus, Plus, ShoppingCart } from "lucide-react";
import { useContext, useState } from "react";
import volanteMegaVirada from "@/assets/volante-mega-virada.png.asset.json";
import { NumberGrid } from "@/components/NumberGrid";
import { betPrice, formatBRL, pad, randomPick, type Game } from "@/lib/games";
import { addToCart, useCart } from "@/lib/store";
import { SiteContentContext } from "@/lib/site-content";

export function MegaViradaPage({ game }: { game: Game }) {
  const content = useContext(SiteContentContext);
  const cart = useCart();
  const [selected, setSelected] = useState<number[]>([]);
  const [qty, setQty] = useState(game.minPick);
  const gridGame = { ...game, cols: 11 };
  const pricingGame = { ...game, basePrice: 6 };
  const ready = selected.length >= qty;
  const displayedPrice = betPrice(pricingGame, ready ? selected.length : qty);
  const savedBets = cart.filter((bet) => bet.gameId === game.id);
  const pendingBet = ready ? { id: "pending", gameId: game.id, numbers: selected, price: displayedPrice } : null;
  const recentBets = pendingBet ? [...savedBets, pendingBet] : savedBets;
  const recentTotal = recentBets.reduce((total, bet) => total + bet.price, 0);

  function toggle(number: number) {
    setSelected((current) => {
      const removing = current.includes(number);
      const next = removing
        ? current.filter((item) => item !== number)
        : current.length < game.maxPick
          ? [...current, number].sort((a, b) => a - b)
          : current;
      if (next.length > qty) setQty(next.length);
      else if (removing && current.length === qty && next.length >= game.minPick) setQty(next.length);
      return next;
    });
  }

  function changeQuantity(next: number) {
    if (next < game.minPick || next > game.maxPick) return;
    setQty(next);
    setSelected((current) => current.length > next ? current.slice(0, next) : current);
  }

  function commitPending() {
    if (!ready) return;
    addToCart({ gameId: game.id, numbers: selected, price: displayedPrice });
    setSelected([]);
    setQty(game.minPick);
  }

  return (
    <div className="mega-virada-page">
      <section className="mega-hero" aria-labelledby="mega-title">
        <div className="mega-hero-tools">
          <Link to="/carrinho" aria-label={`Carrinho com ${cart.length} apostas`}>
            <ShoppingCart aria-hidden="true" /> <strong>{cart.length}</strong>
          </Link>
          <Link to="/pagamento">
            <LockKeyhole aria-hidden="true" /> Acessar
          </Link>
        </div>
        <h1 id="mega-title">Mega da Virada</h1>
        <p className="mega-hero-description">{content.megaDescription}</p>
        <img src={volanteMegaVirada.url} alt="" aria-hidden="true" className="mega-ticket-image" width={249} height={330} />
      </section>

      <section className="mega-contest" aria-labelledby="mega-contest-title">
        <h2 id="mega-contest-title">Concurso nº 3100</h2>
        <p><strong>Encerramento das Apostas:</strong> 31/12/2026 22h00</p>
        <p><strong>Data do Sorteio:</strong> 01/01/2027 11h00</p>
        <p><strong>Estimativa de prêmio:</strong> R$ 1.000.000.000,00</p>
      </section>

      <main className="mega-bet-main">
        <Link to="/resultados" search={{ jogo: game.id }} className="mega-results-link">Resultados Anteriores</Link>
        <section aria-labelledby="mega-bet-title" className="mega-bet-section">
          <h2 id="mega-bet-title">Preencha sua aposta</h2>
          <p className="mega-intro">
            A Mega da Virada é o concurso especial da Mega-Sena que celebra a chegada do novo ano. Considerado o maior concurso das Loterias da Sorte, não acumula: se ninguém acertar os 6 números, o prêmio passa para os acertadores da faixa seguinte, com 5 acertos, e assim por diante. Neste ano, o prêmio estimado é de R$ 1 bilhão. Faça sua aposta e participe!
          </p>
          <div className="mega-number-picker">
            <NumberGrid game={gridGame} selected={selected} onToggle={toggle} maxed={selected.length >= game.maxPick} />
          </div>
          <p className="mega-selected-numbers" aria-label="Números selecionados" aria-live="polite">
            {selected.map((number) => <span key={number}>{pad(number)}</span>)}
          </p>
          <div className="mega-picker-actions">
            <button type="button" onClick={() => setSelected(randomPick(game, qty, selected))}>Complete o Jogo</button>
            <button type="button" disabled={selected.length === 0} onClick={() => { setSelected([]); setQty(game.minPick); }}>Limpar Volante</button>
          </div>
          <p className="mega-surprise-copy">Não sabe em quais números apostar? A Surpresinha está aqui para te ajudar. Nela os números são escolhidos aleatoriamente.</p>
          <button type="button" className="mega-surprise-button" onClick={() => setSelected(randomPick(game, qty))}>
            <Gift aria-hidden="true" /> Surpresinha
          </button>
        </section>

        <section className="mega-price-section" aria-label="Quantidade de números da aposta">
          <span className="mega-quantity-label">Quantidade de números da aposta <span title="Escolha de 6 a 15 números">?</span></span>
          <div className="mega-quantity-control">
            <button type="button" aria-label="Diminuir quantidade" disabled={qty <= game.minPick} onClick={() => changeQuantity(qty - 1)}><Minus aria-hidden="true" /></button>
            <output aria-live="polite" aria-label="Quantidade de números">{qty}</output>
            <button type="button" aria-label="Aumentar quantidade" disabled={qty >= game.maxPick} onClick={() => changeQuantity(qty + 1)}><Plus aria-hidden="true" /></button>
          </div>
        </section>

        <section className="mega-how-to" aria-labelledby="mega-how-title">
          <h2 id="mega-how-title">Como jogar</h2>
          <p>Jogar na Mega da Virada é como jogar nos concursos regulares da Mega-Sena: escolha seus números e concorra a prêmios acertando 6, 5 ou 4 números.</p>
          <p><strong>E tem um diferencial: a Mega da Virada não acumula.</strong> Se ninguém acertar os 6 números, o prêmio passa para a faixa seguinte, e assim por diante.</p>
          <p>Prefere deixar a escolha dos números por conta da sorte? Use a Surpresinha, e o sistema seleciona os números da sua aposta aleatoriamente.</p>
        </section>

        <section className="mega-recent" aria-labelledby="mega-recent-title">
          <h2 id="mega-recent-title">Apostas recentes</h2>
          {recentBets.length === 0 ? (
            <p>As apostas, cotas e combos que você inseriu recentemente no carrinho aparecerão aqui.</p>
          ) : (
            <ul>
              {recentBets.map((bet) => (
                <li key={bet.id}>
                  <span>{bet.numbers.map(pad).join(" · ")}</span>
                  <strong>{formatBRL(bet.price)}</strong>
                </li>
              ))}
            </ul>
          )}
          <p className="mega-recent-total">Total <strong>{formatBRL(recentTotal)}</strong></p>
          <Link to="/pagamento" className="mega-checkout" onClick={commitPending}><Check aria-hidden="true" /> Ir para pagamento</Link>
        </section>
      </main>
    </div>
  );
}
