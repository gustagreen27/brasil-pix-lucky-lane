import { useState } from "react";
import { ChevronLeft, Diamond } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { IllustrativePix } from "@/components/IllustrativePix";

const STEPS = [
  "Acesse seu banco via internet ou aplicativo de pagamentos",
  "Escolha pagar via Pix",
  "Escaneie ou copie o código gerado",
  "Confirme as informações e realize o pagamento.",
];

export function PurchasePayment({ name }: { name: string }) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [showCode, setShowCode] = useState(false);
  return (
    <section className="purchase-payment" aria-label="Forma de pagamento ilustrativa">
      <div className="purchase-pix"><Link to="/pagamento" aria-label="Voltar aos dados"><ChevronLeft aria-hidden="true" /></Link><Diamond aria-hidden="true" /><span>pix</span><small>Ilustrativo</small></div>
      <div className="purchase-person">
        <h3>Dados do apostador:</h3>
        <p>Nome: {name || "Não informado"}</p>
        <p>E-mail: Não informado</p>
      </div>
      {showCode ? <IllustrativePix /> : <div className="purchase-instructions">
        <ol>{STEPS.map((step, index) => <li key={step}><span aria-hidden="true">{index + 1}</span><p>{step}</p></li>)}</ol>
        <p className="purchase-simulation">Esta é uma demonstração. O próximo passo mostra um QR ilustrativo, sem código Pix válido e sem cobrança.</p>
        <label className="purchase-consent"><input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} />Estou ciente de que esta compra é simulada, sem pagamento real.</label>
        <button className="purchase-pay" type="button" disabled={!acknowledged} onClick={() => setShowCode(true)}>Pagar Agora!</button>
        <small className="purchase-pay-note">Abre apenas a demonstração, sem pagamento real.</small>
      </div>}
    </section>
  );
}