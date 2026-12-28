import { useContext } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ReferenceProductCard } from "@/components/GameCard";
import { SiteTitle } from "@/components/SiteTitle";
import { SiteContentContext } from "@/lib/site-content";
import ticketFanAsset from "@/assets/bilhetes-leque.png.asset.json";
import bannerBackgroundAsset from "@/assets/fundo-faixa-produtos.jpg.asset.json";
import { REFERENCE_PRODUCTS } from "@/lib/reference-products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Todos os produtos | Sorte Online" },
      {
        name: "description",
        content:
          "Conheça Mega da Virada, Lotofácil, Quina, +Milionária, Lotomania, Timemania, Dupla Sena, Loteca, Dia de Sorte e Super Sete no Sorte Online.",
      },
      { property: "og:title", content: "Todos os produtos | Sorte Online" },
      {
        property: "og:description",
        content: "Confira os dez produtos, seus prêmios estimados, concursos e datas de sorteio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


function Index() {
  const content = useContext(SiteContentContext);

  return (
    <div className="products-page">
      <section className="catalog-banner" style={{ backgroundImage: `url("${bannerBackgroundAsset.url}")` }}>
        <div className="catalog-container catalog-banner-inner">
          <div className="catalog-banner-copy">
            <h1><SiteTitle text={content.heroTitle} /></h1>
            <p>{content.productsTagline}</p>
          </div>
          <div className="catalog-ticket-art" aria-hidden="true">
            <img src={ticketFanAsset.url} alt="" width={796} height={483} fetchPriority="high" />
          </div>
        </div>
      </section>
      <section className="catalog-container products-section" aria-labelledby="products-title">
        <h2 id="products-title" className="products-title">Todos os <strong>produtos</strong></h2>
        <div className="products-grid">
          {REFERENCE_PRODUCTS.map((product) => (
            <ReferenceProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
