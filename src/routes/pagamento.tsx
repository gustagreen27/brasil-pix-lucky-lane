import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useContext, useState } from "react";
import { Logo } from "@/components/Logo";
import { CheckoutIdentityContext } from "@/components/CheckoutIdentity";

export const Route = createFileRoute("/pagamento")({
  head: () => ({ meta: [
    { title: "Continuar aposta — Sorte Online" },
    { name: "description", content: "Continue sua aposta no simulador Sorte Online, sem pagamentos reais." },
    { property: "og:title", content: "Continuar aposta — Sorte Online" },
    { property: "og:description", content: "Continue sua experiência no simulador Sorte Online." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: PaymentPage,
});

function PaymentPage() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");
  const [cpf, setCpf] = useState("");
  const [name, setName] = useState("");
  const identity = useContext(CheckoutIdentityContext);
  const cpfComplete = cpf.replace(/\D/g, "").length === 11;

  return (
    <div className="payment-page">
      <div className="payment-logo">
        <Link to="/" aria-label="Sorte Online — página inicial"><Logo /></Link>
      </div>
      <main className="payment-content" aria-label="Continuar aposta">
        <h1>Informe seu CPF e clique em "Próximo" para continuar:</h1>
        <form onSubmit={(event) => {
          event.preventDefault();
          if (!cpfComplete) {
            setNotice("Digite os 11 números do CPF para continuar.");
            return;
          }
          if (!name.trim()) {
            setNotice("Informe seu nome para continuar.");
            return;
          }
          identity.setName(name.trim());
          navigate({ to: "/carrinho" }).catch(() => setNotice("Não foi possível continuar. Tente novamente."));
        }}>
          <label className="payment-cpf">
            <UserRound aria-hidden="true" />
            <span className="sr-only">CPF</span>
            <input type="text" inputMode="numeric" autoComplete="off" placeholder="CPF" aria-label="CPF" aria-describedby="payment-disclaimer" value={cpf} onChange={(event) => { setCpf(formatCpf(event.target.value)); setNotice(""); }} />
          </label>
          {cpfComplete && (
            <div className="payment-name">
              <label htmlFor="payment-name">Nome encontrado para este CPF</label>
              <input id="payment-name" type="text" autoComplete="name" placeholder="Digite seu nome" value={name} onChange={(event) => { setName(event.target.value.toUpperCase()); setNotice(""); }} aria-describedby="payment-name-hint" />
              <p id="payment-name-hint">Conferiu? Se o nome não for o seu, ajuste e clique em Continuar.</p>
            </div>
          )}
          <button type="submit" className="payment-next">{cpfComplete ? "Continuar" : "Próximo"}</button>
        </form>
        <p className="payment-signup">É novo por aqui? <button type="button" onClick={() => setNotice("Não é necessário cadastrar-se para usar o simulador. Clique em Próximo para continuar.")}>Cadastre-se</button></p>
        <button type="button" className="payment-help" onClick={() => setNotice("Informe um CPF de exemplo e seu nome, depois clique em Continuar para conferir suas apostas e a forma de pagamento ilustrativa. Não há cobrança real.")}>Preciso de ajuda</button>
        {notice && <p className="payment-notice" role="status">{notice}</p>}
        <p className="payment-disclaimer" id="payment-disclaimer">Simulador sem pagamentos reais. Não é necessário informar seu CPF real; este campo não é enviado nem armazenado.</p>
      </main>
    </div>
  );
}
function formatCpf(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}
