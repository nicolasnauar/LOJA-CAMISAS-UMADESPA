import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ background: "var(--verde-deep)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "2.5rem 1rem", textAlign: "center" }}>
      <Image src="/images/logo.png" alt="UMADESPA" width={110} height={30} className="mx-auto mb-4 opacity-60" />
      <p style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.78rem", color: "rgba(245,240,232,0.35)", letterSpacing: "0.5px" }}>
        <strong style={{ color: "var(--laranja)" }}>UMADESPA</strong> — União das Mocidades Assembleianas do Pará
      </p>
      <p style={{ fontFamily: "var(--font-barlow-condensed)", fontSize: "0.72rem", color: "rgba(245,240,232,0.25)", marginTop: "4px" }}>
        Congresso 2025 · Unidos pelo Espírito Santo · Ef 4:3-4
      </p>
    </footer>
  );
}
