import { useEffect, useState } from "react";
import { Clock3, Copy } from "lucide-react";
import qrcode from "qrcode-generator";

const DEMO_CODE = "SORTE-ONLINE-DEMONSTRACAO-SEM-VALOR-NAO-PAGAR";

function demoQr() {
  const qr = qrcode(0, "M");
  qr.addData(DEMO_CODE);
  qr.make();
  return qr.createDataURL(6, 12);
}

export function IllustrativePix() {
  const [remaining, setRemaining] = useState(300);
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing || remaining === 0) return;
    const timer = window.setInterval(() => setRemaining((seconds) => Math.max(0, seconds - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [playing, remaining]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(DEMO_CODE);
      setNotice("Código de demonstração copiado. Ele não permite pagamentos.");
    } catch {
      setNotice("Não foi possível copiar automaticamente. Selecione o código e copie manualmente.");
    }
  }

  const time = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
  return (
    <div className="purchase-instructions purchase-code" aria-label="Código de demonstração">
      <h3>Escaneie o código a seguir</h3>
      <p className="purchase-demo-label">DEMONSTRAÇÃO · SEM VALOR PARA PAGAMENTO</p>
      {remaining > 0 && <img src={demoQr()} width={222} height={222} alt="QR de demonstração, sem código Pix ou valor para pagamento" />}
      <h3>Ou copie este código de demonstração</h3>
      <p>Este QR contém apenas um texto de exemplo. Não o utilize no aplicativo do seu banco.</p>
      <div className="purchase-copy"><input aria-label="Código ilustrativo" value={DEMO_CODE} readOnly onFocus={(event) => event.target.select()} /><button type="button" disabled={remaining === 0} onClick={() => { copyCode().catch(() => setNotice("Não foi possível copiar o código.")); }}><Copy size={16} aria-hidden="true" />Copiar código</button></div>
      <p className="purchase-countdown"><Clock3 size={17} aria-hidden="true" />{remaining > 0 ? `Você tem ${time} minutos para explorar esta demonstração` : "Demonstração expirada. Nenhum pagamento foi realizado."}</p>
      {remaining > 0 ? <button className="purchase-timer-control" type="button" onClick={() => setPlaying((current) => !current)}>{playing ? "Pausar contagem" : "Retomar contagem"}</button> : <button className="purchase-timer-control" type="button" onClick={() => { setRemaining(300); setPlaying(true); }}>Reiniciar demonstração</button>}
      {notice && <p className="purchase-copy-notice" role="status">{notice}</p>}
      <p className="purchase-code-note">Suas apostas permanecem no carrinho. Esta etapa não confirma pagamento, não gera cobrança e não cria bilhetes.</p>
    </div>
  );
}