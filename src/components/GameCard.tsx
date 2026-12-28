import { Link } from "@tanstack/react-router";
import { Clover } from "lucide-react";
import lotofacilHeaderAsset from "@/assets/faixa-lotofacil.png.asset.json";
import diaDeSorteHeaderAsset from "@/assets/faixa-dia-de-sorte.png.asset.json";
import lotomaniaHeaderAsset from "@/assets/faixa-lotomania.png.asset.json";
import cardBackgroundAsset from "@/assets/fundo-card-trevos.png.asset.json";

const cardBodyStyle = { backgroundImage: `url("${cardBackgroundAsset.url}")` };
import type { ReferenceProduct } from "@/lib/reference-products";
import {
  estimatedPrize,
  formatMillions,
  formatDate,
  getDrawState,
  weekdayName,
  formatBRL,
  type Game,
} from "@/lib/games";

const HEADER_STRIPS: Partial<Record<Game["id"], string>> = {
  facil: lotofacilHeaderAsset.url,
  sorte: diaDeSorteHeaderAsset.url,
  mania: lotomaniaHeaderAsset.url,
};

export function ReferenceProductCard({ product }: { product: ReferenceProduct }) {
  return (
    <article data-game={product.id} className="product-card product-reference-card" aria-label={`${product.name} — exemplo ilustrativo`}>
      <div className="product-card-heading product-reference-heading">
        <img src={product.header} alt="" width={393} height={64} loading="lazy" aria-hidden="true" />
        <h2>{product.name}</h2>
      </div>
      <div className="product-card-body" style={cardBodyStyle}>
        <div className="product-prize">
          <strong>{product.prize}</strong>
          <span>{product.shortPrize}</span>
        </div>
        <p className="product-concurso">Prêmio estimado do concurso {product.concurso}</p>
        <p className="product-schedule">
          {product.drawLabel} <strong>{product.weekday}</strong><br />
          <strong>{product.dateTime}</strong>
        </p>
        <p className="product-note">
          Apostas se encerram em {product.closingOnNewLine ? <><br />{product.closing}</> : product.closing}
        </p>
        {product.hasBolao ? (
          <>
            <button type="button" className="product-primary-action" disabled>Compre seu bolão</button>
            <span className="product-or">OU</span>
          </>
        ) : null}
        {product.id === "mega" ? (
          <Link to="/jogos/$gameId" params={{ gameId: "mega" }} className="product-secondary-action" aria-label={`Aposte por ${product.price}`}>
            <strong>Aposte</strong><span>por {product.price}</span>
          </Link>
        ) : (
          <button type="button" className={product.hasBolao ? "product-secondary-action" : "product-secondary-action product-single-action"} disabled>
            <strong>Aposte</strong><span>por {product.price}</span>
          </button>
        )}
      </div>
    </article>
  );
}

export function GameCard({ game }: { game: Game }) {
  const { next } = getDrawState(game);
  const strip = HEADER_STRIPS[game.id];
  return (
    <article
      data-game={game.id}
      className="product-card"
    >
      <div className={strip ? "product-card-heading product-reference-heading" : "product-card-heading"}>
        {strip
          ? <img src={strip} alt="" width={393} height={64} aria-hidden="true" />
          : <Clover className="size-7 shrink-0" fill="currentColor" aria-hidden="true" />}
        <h2>{game.name}</h2>
      </div>
      <div className="product-card-body" style={cardBodyStyle}>
        <div className="product-prize">
          <strong>{formatBRL(estimatedPrize(game, next.concurso) * 1_000_000)}</strong>
          <span>({formatMillions(estimatedPrize(game, next.concurso))})</span>
        </div>
        <p className="product-concurso">Prêmio estimado do concurso {next.concurso}</p>
        <p className="product-schedule">
          Sorteio <strong>{weekdayName(next.date)}</strong><br />
          <strong>{formatDate(next.date)} às 20h00</strong>
        </p>
        <p className="product-note">{game.tagline}</p>
        <Link to="/jogos/$gameId" params={{ gameId: game.id }} className="product-primary-action">
          Escolha seus números
        </Link>
        <span className="product-or">OU</span>
        <Link to="/jogos/$gameId" params={{ gameId: game.id }} className="product-secondary-action" aria-label={`Apostar agora em ${game.name}`}>
          <strong>Aposte</strong><span>por {formatBRL(game.basePrice)}</span>
        </Link>
      </div>
    </article>
  );
}
