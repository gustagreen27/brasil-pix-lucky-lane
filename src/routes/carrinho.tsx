import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, ShoppingCart, Ticket as TicketIcon, Trash2, Clover } from "lucide-react";
import { useContext } from "react";
import { Logo } from "@/components/Logo";
import { CheckoutIdentityContext } from "@/components/CheckoutIdentity";
import { PurchasePayment } from "@/components/PurchasePayment";
import { formatBRL, getDrawState, getGame } from "@/lib/games";
import { clearCart, removeFromCart, useCart } from "@/lib/store";
import ticketFanAsset from "@/assets/home-com-sorte.png.asset.json";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [
    { title: "Compra de Apostas — Sorte Online" },
    { name: "description", content: "Confira seus números e finalize seus bilhetes no simulador Sorte Online, sem pagamento real." },
    { property: "og:title", content: "Compra de Apostas — Sorte Online" },
    { property: "og:description", content: "Revise seu carrinho e a forma de pagamento ilustrativa. Nenhuma cobrança real." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: CartPage,
});

function CartPage() {
  const cart = useCart();
  const { name } = useContext(CheckoutIdentityContext);
  const total = cart.reduce((sum, bet) => sum + bet.price, 0);

  return (
    <div className="purchase-page">
      <header className="purchase-hero">
        <div className="purchase-hero-inner">
          <Link to="/" className="purchase-logo" aria-label="Sorte Online — página inicial"><Logo /></Link>
          <div className="purchase-account">
            <p>Olá{name ? <>, <strong>{name.split(" ")[0]}!</strong></> : "!"} <Bell size={16} aria-hidden="true" /></p>
            <div><a href="#purchase-cart" aria-label={`Carrinho com ${cart.length} apostas`}><ShoppingCart size={20} aria-hidden="true" /><strong>{cart.length}</strong></a><Link to="/minhas-apostas">Minhas apostas</Link></div>
          </div>
          <h1>Compra de Apostas</h1>
          <p className="purchase-subtitle">Confira todas as suas apostas e escolha sua forma de pagamento.</p>
          <img className="purchase-tickets" src={ticketFanAsset.url} alt="Leque de bilhetes de loteria" width={796} height={483} fetchPriority="high" />
        </div>
      </header>
      <main className="purchase-content" id="purchase-cart">
        <h2>Forma de Pagamento</h2>
        <p className="purchase-intro">Para simular sua compra, confira a opção de pagamento abaixo.</p>
        <h2>Carrinho</h2>
        {cart.length === 0 ? <div className="purchase-empty"><TicketIcon size={36} aria-hidden="true" /><h3>Seu carrinho está vazio</h3><p>Escolha um jogo e marque seus números.</p><Link to="/jogos/$gameId" params={{ gameId: "mega" }}>Ver jogos</Link></div> : (
          <div className="purchase-grid">
            <PurchasePayment name={name} />
            <aside className="purchase-summary" aria-label="Resumo das apostas">
              <p className="purchase-total">Total da compra: <strong>{formatBRL(total)}</strong></p>
              <p className="purchase-save-note">Seus bilhetes simulados ficarão em Minhas apostas.</p>
              <ul className="purchase-bets">{cart.map((bet) => {
                const game = getGame(bet.gameId);
                if (!game) return null;
                return <li key={bet.id} data-game={game.id}>
                  <div className="purchase-bet-heading"><Clover aria-hidden="true" /><h3>{game.id === "mega" ? "mega da virada" : game.name}</h3><button type="button" aria-label={`Remover aposta da ${game.name}`} onClick={() => removeFromCart(bet.id)}><Trash2 size={16} aria-hidden="true" /></button></div>
                  <p className="purchase-numbers-label">Números selecionados</p>
                  <div className="purchase-numbers">{bet.numbers.map((number) => <strong key={number}>{String(number).padStart(2, "0")}</strong>)}</div>
                  <p className="purchase-contest">Concurso: {getDrawState(game).next.concurso}<br />Valor: {formatBRL(bet.price)}</p>
                </li>;
              })}</ul>
              <button className="purchase-clear" type="button" onClick={clearCart}>Esvaziar carrinho</button>
            </aside>
          </div>
        )}
        <p className="purchase-footer">Sorte Online · Simulador independente, sem apostas ou pagamentos reais.</p>
      </main>
    </div>
  );
}
