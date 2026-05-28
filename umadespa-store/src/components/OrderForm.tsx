"use client";
import { useState } from "react";
import { useCartStore } from "@/lib/store";
import type { Size } from "@/types";

const SIZES: Size[] = ["PP", "P", "M", "G", "GG", "XGG"];
const UNIT_PRICE = 39.9;
const MIN_QTY = 10;

function fmt(v: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
}

export default function OrderForm({ onNext }: { onNext: () => void }) {
  const [selectedSize, setSelectedSize] = useState<Size>("M");
  const [qty, setQty] = useState(MIN_QTY);
  const { items, addItem, removeItem, updateQuantity, customer, setCustomer, totalItems, totalAmount } = useCartStore();

  const handleAddToCart = () => {
    addItem(selectedSize, qty);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalItems() < MIN_QTY) {
      alert(`Pedido mínimo de ${MIN_QTY} unidades. Você tem ${totalItems()} no carrinho.`);
      return;
    }
    if (!customer.name || !customer.phone || !customer.email) {
      alert("Preencha nome, telefone e e-mail.");
      return;
    }
    onNext();
  };

  return (
    <section id="order" className="max-w-5xl mx-auto px-4 py-14">
      {/* Eyebrow */}
      <div className="flex items-center gap-3 mb-2">
        <span style={{ display: "inline-block", width: "20px", height: "2px", background: "var(--laranja)" }} />
        <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "4px", textTransform: "uppercase", color: "var(--laranja)" }}>
          Faça seu pedido
        </span>
      </div>
      <h2 style={{ fontFamily: "var(--font-oswald)", fontSize: "2rem", fontWeight: 700, textTransform: "uppercase", color: "#fff", marginBottom: "2rem" }}>
        Monte seu pedido
      </h2>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
        {/* LEFT: Size + Cart */}
        <div>
          {/* Size selector */}
          <div className="rounded-sm p-5 mb-4" style={{ background: "var(--verde-mid)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <label style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", display: "block", marginBottom: "12px" }}>
              Tamanho
            </label>
            <div className="flex flex-wrap gap-2 mb-5">
              {SIZES.map((sz) => (
                <button key={sz} type="button" onClick={() => setSelectedSize(sz)}
                  className="transition-all"
                  style={{
                    width: "52px", height: "52px", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer",
                    background: selectedSize === sz ? "var(--laranja)" : "transparent",
                    border: selectedSize === sz ? "2px solid var(--laranja)" : "1.5px solid rgba(255,255,255,0.18)",
                    color: selectedSize === sz ? "#fff" : "rgba(245,240,232,0.55)",
                  }}>
                  {sz}
                </button>
              ))}
            </div>

            <label style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", display: "block", marginBottom: "8px" }}>
              Quantidade
            </label>
            <div className="flex items-center gap-0 mb-4" style={{ border: "1.5px solid rgba(255,255,255,0.18)", borderRadius: "2px", overflow: "hidden", width: "fit-content" }}>
              <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))}
                style={{ width: "44px", height: "44px", background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", fontSize: "1.3rem", cursor: "pointer", fontFamily: "var(--font-oswald)" }}
                className="hover:bg-orange-600 transition-colors">−</button>
              <input type="number" value={qty} readOnly
                style={{ width: "60px", height: "44px", background: "transparent", border: "none", textAlign: "center", fontFamily: "var(--font-oswald)", fontSize: "1.1rem", fontWeight: 700, color: "#fff", borderLeft: "1.5px solid rgba(255,255,255,0.12)", borderRight: "1.5px solid rgba(255,255,255,0.12)" }} />
              <button type="button" onClick={() => setQty(q => q + 1)}
                style={{ width: "44px", height: "44px", background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", fontSize: "1.3rem", cursor: "pointer", fontFamily: "var(--font-oswald)" }}
                className="hover:bg-orange-600 transition-colors">+</button>
            </div>

            <button type="button" onClick={handleAddToCart}
              className="w-full py-3 text-white font-bold uppercase tracking-widest transition-all hover:opacity-90 active:scale-98"
              style={{ background: "var(--verde-light)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "1rem", letterSpacing: "2px" }}>
              + Adicionar ao carrinho
            </button>
          </div>

          {/* Cart */}
          {items.length > 0 && (
            <div className="rounded-sm p-5" style={{ background: "rgba(224,92,0,0.07)", border: "1px solid rgba(224,92,0,0.25)" }}>
              <h3 style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", marginBottom: "12px" }}>
                🛒 Carrinho
              </h3>
              {items.map((item) => (
                <div key={item.size} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontFamily: "var(--font-oswald)", fontSize: "1rem", color: "#fff" }}>
                    Tam. {item.size}
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => item.quantity > 1 ? updateQuantity(item.size, item.quantity - 1) : removeItem(item.size)}
                      style={{ width: "26px", height: "26px", borderRadius: "2px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--cinza)", cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                    <span style={{ fontFamily: "var(--font-oswald)", fontSize: "1rem", color: "#fff", minWidth: "24px", textAlign: "center" }}>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.size, item.quantity + 1)}
                      style={{ width: "26px", height: "26px", borderRadius: "2px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--cinza)", cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                    <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.95rem", color: "var(--cinza)", minWidth: "70px", textAlign: "right" }}>
                      {fmt(item.total)}
                    </span>
                    <button type="button" onClick={() => removeItem(item.size)}
                      style={{ marginLeft: "4px", color: "rgba(255,100,100,0.6)", cursor: "pointer", background: "none", border: "none", fontSize: "1rem" }} title="Remover">×</button>
                  </div>
                </div>
              ))}

              {/* Total */}
              <div className="flex justify-between items-baseline pt-3 mt-1">
                <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.7rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--cinza)" }}>Total</span>
                <span style={{ fontFamily: "var(--font-oswald)", fontSize: "1.6rem", fontWeight: 700, color: "var(--laranja)" }}>{fmt(totalAmount())}</span>
              </div>

              {totalItems() < MIN_QTY && (
                <p style={{ fontSize: "0.78rem", color: "#fbbf24", fontStyle: "italic", marginTop: "8px" }}>
                  ⚠️ Faltam {MIN_QTY - totalItems()} unidades para atingir o mínimo de 10.
                </p>
              )}
            </div>
          )}
        </div>

        {/* RIGHT: Customer data */}
        <div className="rounded-sm p-5" style={{ background: "var(--verde-mid)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h3 style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "3px", textTransform: "uppercase", color: "var(--laranja)", marginBottom: "16px" }}>
            Seus dados
          </h3>

          {[
            { id: "name", label: "Nome completo *", placeholder: "Seu nome completo", type: "text", required: true, autoComplete: "name" },
            { id: "phone", label: "Telefone / WhatsApp *", placeholder: "(91) 9 9999-9999", type: "tel", required: true, autoComplete: "tel" },
            { id: "email", label: "E-mail *", placeholder: "seu@email.com", type: "email", required: true, autoComplete: "email" },
            { id: "cargo", label: "Cargo", placeholder: "Ex: Pastor, Líder, Jovem...", type: "text", required: false, autoComplete: "off" },
            { id: "campo", label: "Campo", placeholder: "Nome do seu campo", type: "text", required: false, autoComplete: "off" },
            { id: "supervisao", label: "Supervisão", placeholder: "Nome da supervisão", type: "text", required: false, autoComplete: "off" },
          ].map(({ id, label, placeholder, type, required, autoComplete }) => (
            <div key={id} className="mb-4">
              <label htmlFor={id} style={{ display: "block", fontFamily: "var(--font-barlow-condensed)", fontSize: "0.68rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--laranja)", marginBottom: "6px" }}>
                {label}
              </label>
              <input id={id} type={type} required={required} autoComplete={autoComplete}
                placeholder={placeholder}
                value={customer[id as keyof typeof customer]}
                onChange={(e) => setCustomer({ [id]: e.target.value })}
                style={{ width: "100%", padding: "11px 14px", background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.1)", borderBottom: "2px solid rgba(255,255,255,0.18)", borderRadius: "2px", fontFamily: "var(--font-barlow)", fontSize: "0.95rem", color: "#fff", outline: "none", transition: "border-color 0.2s" }}
                onFocus={(e) => e.target.style.borderBottomColor = "var(--laranja)"}
                onBlur={(e) => e.target.style.borderBottomColor = "rgba(255,255,255,0.18)"}
              />
            </div>
          ))}

          <button type="submit"
            className="w-full mt-2 py-4 text-white uppercase tracking-widest transition-all hover:opacity-90 active:scale-98 flex items-center justify-center gap-3"
            style={{ background: "var(--laranja)", borderRadius: "2px", fontFamily: "var(--font-oswald)", fontSize: "1.15rem", fontWeight: 700, letterSpacing: "2.5px", border: "none", cursor: "pointer" }}>
            Ir para pagamento
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <p style={{ fontSize: "0.75rem", color: "var(--cinza)", textAlign: "center", marginTop: "8px", fontStyle: "italic" }}>
            Pedido mínimo de 10 unidades · R$ 39,90 por peça
          </p>
        </div>
      </form>
    </section>
  );
}
