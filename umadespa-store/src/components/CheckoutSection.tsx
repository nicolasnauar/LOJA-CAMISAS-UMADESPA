"use client";
import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";

function fmt(v: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
}

export default function CheckoutSection({ onBack }: { onBack: () => void }) {
  const router = useRouter();
  const { items, customer, totalAmount, totalItems } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/create-preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customer, totalAmount: totalAmount() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erro ao criar preferência de pagamento.");
      // Redirect to Mercado Pago checkout
      window.location.href = data.initPoint;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erro inesperado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="checkout" className="max-w-3xl mx-auto px-4 py-14">
      {/* Eyebrow */}
      <div className="flex items-center gap-3 mb-2">
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", color: "var(--cinza)", fontFamily: "var(--font-barlow-condensed)", fontSize: "0.78rem", letterSpacing: "1px" }}>
          ← Voltar
        </button>
      </div>
      <h2 style={{ fontFamily: "var(--font-oswald)", fontSize: "2rem", fontWeight: 700, textTransform: "uppercase", color: "#fff", marginBottom: "2rem" }}>
        Confirmar pagamento
      </h2>

      <div className="grid gap-5">
        {/* Order summary */}
        <div className="rounded-sm p-5" style={{ background: "var(--verde-mid)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h3 style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", marginBottom: "12px" }}>
            Resumo do pedido
          </h3>
          {items.map((item) => (
            <div key={item.size} className="flex justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "1rem", color: "var(--cinza)" }}>Tamanho {item.size} × {item.quantity}</span>
              <span style={{ fontFamily: "var(--font-oswald)", fontSize: "1rem", color: "#fff" }}>{fmt(item.total)}</span>
            </div>
          ))}
          <div className="flex justify-between items-baseline pt-4">
            <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.7rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--cinza)" }}>Total ({totalItems()} peças)</span>
            <span style={{ fontFamily: "var(--font-oswald)", fontSize: "2rem", fontWeight: 700, color: "var(--laranja)" }}>{fmt(totalAmount())}</span>
          </div>
        </div>

        {/* Customer */}
        <div className="rounded-sm p-5" style={{ background: "var(--verde-mid)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h3 style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", marginBottom: "12px" }}>
            Seus dados
          </h3>
          {[
            ["Nome", customer.name], ["Telefone", customer.phone], ["E-mail", customer.email],
            ["Cargo", customer.cargo], ["Campo", customer.campo], ["Supervisão", customer.supervisao],
          ].filter(([, v]) => v).map(([label, value]) => (
            <div key={label} className="flex justify-between py-1.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.85rem", color: "var(--cinza)", letterSpacing: "0.5px" }}>{label}</span>
              <span style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", color: "#fff", fontWeight: 500 }}>{value}</span>
            </div>
          ))}
        </div>

        {/* Payment methods info */}
        <div className="rounded-sm p-5" style={{ background: "rgba(224,92,0,0.07)", border: "1px solid rgba(224,92,0,0.2)" }}>
          <h3 style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", marginBottom: "14px" }}>
            Formas de pagamento disponíveis
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              { icon: "▣", label: "Pix", sub: "Aprovação imediata" },
              { icon: "💳", label: "Crédito", sub: "Até 12x" },
              { icon: "🏧", label: "Débito", sub: "Aprovação imediata" },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3 rounded-sm flex-1"
                style={{ background: "rgba(0,0,0,0.25)", border: "1px solid rgba(255,255,255,0.08)", minWidth: "140px" }}>
                <span style={{ fontSize: "1.3rem" }}>{icon}</span>
                <div>
                  <div style={{ fontFamily: "var(--font-oswald)", fontSize: "0.95rem", color: "#fff", fontWeight: 600 }}>{label}</div>
                  <div style={{ fontFamily: "var(--font-barlow)", fontSize: "0.72rem", color: "var(--cinza)" }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--cinza)", marginTop: "12px", fontStyle: "italic" }}>
            Você selecionará a forma de pagamento na próxima tela (Mercado Pago).
          </p>
        </div>

        {error && (
          <div className="rounded-sm p-4" style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)", color: "#f87171", fontSize: "0.9rem" }}>
            ⚠️ {error}
          </div>
        )}

        <button onClick={handleCheckout} disabled={loading}
          className="w-full py-5 text-white uppercase tracking-widest transition-all hover:opacity-90 active:scale-98 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: "var(--laranja)", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "1.25rem", fontWeight: 700, letterSpacing: "2.5px", border: "none", cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? (
            <>
              <span className="animate-spin-custom inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
              Aguarde...
            </>
          ) : (
            <>
              🔒 Pagar {fmt(totalAmount())}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </>
          )}
        </button>

        <p style={{ fontSize: "0.75rem", color: "var(--cinza)", textAlign: "center", fontStyle: "italic" }}>
          Pagamento processado com segurança pelo Mercado Pago 🔒
        </p>
      </div>
    </section>
  );
}
