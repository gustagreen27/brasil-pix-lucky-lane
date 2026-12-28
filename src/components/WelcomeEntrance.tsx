import { useContext, useState, type ReactNode } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SiteTitle } from "@/components/SiteTitle";
import { SiteContentContext } from "@/lib/site-content";
import ticketFanAsset from "@/assets/home-com-sorte.png.asset.json";

function TicketFan() {
  return (
    <div className="entry-tickets" aria-hidden="true">
      <img
        className="entry-tickets-image"
        src={ticketFanAsset.url}
        alt=""
        width={796}
        height={483}
        fetchPriority="high"
      />
    </div>
  );
}

export function WelcomeEntrance({ children }: { children: ReactNode }) {
  const content = useContext(SiteContentContext);
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);

  return (
    <>
      {!accepted && (
        <div className="entry-page">
          <header className="entry-topbar">
            <div className="entry-topbar-inner">
              <Logo />
            </div>
          </header>
          <main className="entry-banner">
            <div className="entry-inner">
              <h1 className="entry-title"><SiteTitle text={content.heroTitle} /></h1>
              <div className="entry-content">
                <section className="entry-question" aria-label="Confirmação de idade">
                  <span className="entry-corner" aria-hidden="true" />
                  {declined ? (
                    <>
                      <h2>Este simulador é para maiores de 18 anos.</h2>
                      <p>Obrigado pela visita. A participação é exclusiva para adultos.</p>
                      <button className="entry-back" type="button" onClick={() => setDeclined(false)}>
                        <ArrowLeft size={16} aria-hidden="true" /> Voltar
                      </button>
                    </>
                  ) : (
                    <>
                      <h2>Você tem mais de 18 anos?</h2>
                      <div className="entry-actions">
                        <button type="button" className="entry-no" onClick={() => setDeclined(true)}>Não</button>
                        <button type="button" className="entry-yes" onClick={() => setAccepted(true)}>Sim</button>
                      </div>
                    </>
                  )}
                </section>
                <TicketFan />
                <div className="entry-age-seal">
                  <ShieldCheck size={23} strokeWidth={1.5} aria-hidden="true" />
                  <strong>18+</strong>
                  <span>PARA MAIORES</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      )}
      <div hidden={!accepted}>{children}</div>
    </>
  );
}