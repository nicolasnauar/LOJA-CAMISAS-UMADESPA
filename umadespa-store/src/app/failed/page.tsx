import Image from "next/image";
import Link from "next/link";

export default function FailedPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "var(--verde-dark)" }}>
      <div className="max-w-lg w-full text-center animate-fade-up">
        <Image src="/images/logo.png" alt="UMADESPA" width={140} height={39} className="mx-auto mb-10" />

        <div className="mx-auto mb-8 flex items-center justify-center rounded-full"
          style={{ width: "96px", height: "96px", background: "rgba(239,68,68,0.12)", border: "2px solid rgba(239,68,68,0.3)" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><path d="M15 9l-6 6M9 9l6 6" />
          </svg>
        </div>

        <div className="inline-block px-4 py-1.5 rounded-full mb-4"
          style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", fontFamily: "var(--font-barlow-condensed)", fontSize: "0.7rem", letterSpacing: "3px", textTransform: "uppercase", color: "#f87171" }}>
          Pagamento Não Aprovado
        </div>

        <h1 style={{ fontFamily: "var(--font-oswald)", fontSize: "2.8rem", fontWeight: 700, textTransform: "uppercase", color: "#fff", lineHeight: 0.95, marginBottom: "1rem" }}>
          Algo deu<br /><span style={{ color: "#f87171" }}>Errado</span>
        </h1>

        <p style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem", color: "var(--cinza)", lineHeight: 1.6, marginBottom: "2.5rem" }}>
          Não foi possível processar seu pagamento.<br />
          Verifique os dados do cartão e tente novamente, ou escolha outra forma de pagamento.
        </p>

        <Link href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 text-white uppercase tracking-widest transition-all hover:opacity-90"
          style={{ background: "var(--laranja)", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "1rem", fontWeight: 700, letterSpacing: "2px" }}>
          Tentar novamente
        </Link>
      </div>
    </main>
  );
}
