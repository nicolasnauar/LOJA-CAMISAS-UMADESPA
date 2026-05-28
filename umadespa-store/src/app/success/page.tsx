"use client";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";

export default function SuccessPage() {
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "var(--verde-dark)" }}>
      <div className="max-w-lg w-full text-center animate-fade-up">
        <Image src="/images/logo.png" alt="UMADESPA" width={140} height={39} className="mx-auto mb-10" />

        {/* Big check */}
        <div className="mx-auto mb-8 flex items-center justify-center rounded-full"
          style={{ width: "96px", height: "96px", background: "rgba(34,197,94,0.12)", border: "2px solid rgba(34,197,94,0.35)" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <div className="inline-block px-4 py-1.5 rounded-full mb-4"
          style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", fontFamily: "var(--font-barlow-condensed)", fontSize: "0.7rem", letterSpacing: "3px", textTransform: "uppercase", color: "#4ade80" }}>
          Pagamento Aprovado
        </div>

        <h1 style={{ fontFamily: "var(--font-oswald)", fontSize: "2.8rem", fontWeight: 700, textTransform: "uppercase", color: "#fff", lineHeight: 0.95, marginBottom: "1rem" }}>
          Pedido<br /><span style={{ color: "var(--laranja)" }}>Confirmado!</span>
        </h1>

        <p style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem", color: "var(--cinza)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
          Glória a Deus! 🙏<br />
          Seu pagamento foi aprovado e em breve entraremos em contato pelo WhatsApp para combinar a entrega.
        </p>

        <p style={{ fontFamily: "var(--font-barlow-condensed)", fontStyle: "italic", fontSize: "0.95rem", color: "rgba(245,240,232,0.4)", marginBottom: "2.5rem" }}>
          "Esforçai-vos por manter a unidade do Espírito pelo vínculo da paz." — Ef 4:3
        </p>

        <p style={{ fontSize: "0.82rem", color: "var(--cinza)", marginBottom: "2rem" }}>
          Um e-mail de confirmação foi enviado para você.
        </p>

        <Link href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 text-white uppercase tracking-widest transition-all hover:opacity-90"
          style={{ background: "var(--laranja)", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "1rem", fontWeight: 700, letterSpacing: "2px" }}>
          Fazer outro pedido
        </Link>
      </div>
    </main>
  );
}
