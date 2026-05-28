import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--verde-dark)" }}>
      {/* Banner image */}
      <div className="relative w-full" style={{ height: "240px" }}>
        <Image src="/images/banner.jpg" alt="UMADESPA Congresso 2025" fill
          className="object-cover object-center" priority />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(9,26,14,0.2) 0%, rgba(9,26,14,0.85) 100%)" }} />
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center py-12">
          {/* Text */}
          <div className="animate-fade-up">
            <div className="flex items-center gap-3 mb-4">
              <span style={{ display: "inline-block", width: "24px", height: "2px", background: "var(--laranja)" }} />
              <span style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.72rem", letterSpacing: "4px", textTransform: "uppercase", color: "var(--laranja)" }}>
                Edição Limitada — 2025
              </span>
            </div>
            <h1 style={{ fontFamily: "var(--font-oswald)", fontSize: "clamp(2.4rem,6vw,4rem)", fontWeight: 700, lineHeight: 0.95, textTransform: "uppercase", color: "#fff" }}>
              Unidos pelo<br />
              <span style={{ color: "var(--laranja)" }}>Espírito</span><br />
              Santo
            </h1>
            <p style={{ marginTop: "1rem", fontFamily: "var(--font-barlow-condensed)", fontStyle: "italic", color: "var(--cinza)", fontSize: "1.05rem", letterSpacing: "0.3px" }}>
              "Esforçai-vos por manter a unidade do Espírito<br className="hidden sm:block" /> pelo vínculo da paz." — Ef 4:3
            </p>

            {/* Stats */}
            <div className="flex gap-6 mt-8">
              {[
                { val: "R$ 39,90", lbl: "por unidade" },
                { val: "Mín. 10", lbl: "unidades" },
                { val: "Edição", lbl: "limitada" },
              ].map(({ val, lbl }) => (
                <div key={lbl}>
                  <div style={{ fontFamily: "var(--font-oswald)", fontSize: "1.4rem", fontWeight: 700, color: "#fff", lineHeight: 1 }}>{val}</div>
                  <div style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.7rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--cinza)", marginTop: "3px" }}>{lbl}</div>
                </div>
              ))}
            </div>

            <a href="#order"
              className="inline-flex items-center gap-3 mt-8 px-7 py-4 text-white font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
              style={{ background: "var(--laranja)", fontFamily: "var(--font-oswald)", fontSize: "1.05rem", borderRadius: "2px" }}>
              Fazer pedido
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Shirt image */}
          <div className="relative animate-fade-up-1 flex justify-center">
            <div className="relative" style={{ width: "100%", maxWidth: "420px", borderRadius: "4px", overflow: "hidden" }}>
              <Image src="/images/camisa.jpg" alt="Camisa Congresso UMADESPA 2025" width={420} height={236}
                className="w-full h-auto object-cover" />
              {/* Orange stripe accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: "var(--laranja)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.07)" }} />
    </section>
  );
}
