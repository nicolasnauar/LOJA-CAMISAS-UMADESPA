import Image from "next/image";
import Link from "next/link";

export default function PendingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "var(--verde-dark)" }}>
      <div className="max-w-lg w-full text-center animate-fade-up">
        <Image src="/images/logo.png" alt="UMADESPA" width={140} height={39} className="mx-auto mb-10" />

        <div className="mx-auto mb-8 flex items-center justify-center rounded-full"
          style={{ width: "96px", height: "96px", background: "rgba(234,179,8,0.12)", border: "2px solid rgba(234,179,8,0.35)" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>

        <div className="inline-block px-4 py-1.5 rounded-full mb-4"
          style={{ background: "rgba(234,179,8,0.1)", border: "1px solid rgba(234,179,8,0.3)", fontFamily: "var(--font-barlow-condensed)", fontSize: "0.7rem", letterSpacing: "3px", textTransform: "uppercase", color: "#fbbf24" }}>
          Pagamento Pendente
        </div>

        <h1 style={{ fontFamily: "var(--font-oswald)", fontSize: "2.8rem", fontWeight: 700, textTransform: "uppercase", color: "#fff", lineHeight: 0.95, marginBottom: "1rem" }}>
          Aguardando<br /><span style={{ color: "#fbbf24" }}>Pagamento</span>
        </h1>

        <p style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem", color: "var(--cinza)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
          Seu pedido foi recebido e está aguardando a confirmação do pagamento.<br />
          Assim que for aprovado, você receberá um e-mail de confirmação.
        </p>

        <div className="rounded-sm p-4 mb-6 text-left"
          style={{ background: "rgba(234,179,8,0.06)", border: "1px solid rgba(234,179,8,0.2)" }}>
          <h3 style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "#fbbf24", marginBottom: "10px" }}>
            Se pagou por boleto ou Pix manual:
          </h3>
          <ul style={{ fontFamily: "var(--font-barlow)", fontSize: "0.88rem", color: "var(--cinza)", lineHeight: 1.8, paddingLeft: "1.2rem" }}>
            <li>O boleto pode levar até 3 dias úteis para compensar</li>
            <li>O Pix costuma ser aprovado em minutos</li>
            <li>Verifique seu e-mail para instruções de pagamento</li>
          </ul>
        </div>

        <p style={{ fontFamily: "var(--font-barlow-condensed)", fontStyle: "italic", fontSize: "0.95rem", color: "rgba(245,240,232,0.4)", marginBottom: "2.5rem" }}>
          "Unidos pelo Espírito Santo" — Ef 4:3
        </p>

        <Link href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 text-white uppercase tracking-widest transition-all hover:opacity-90"
          style={{ background: "var(--laranja)", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "1rem", fontWeight: 700, letterSpacing: "2px" }}>
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
