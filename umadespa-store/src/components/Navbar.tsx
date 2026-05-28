"use client";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";

export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{ background: "rgba(9,26,14,0.92)", borderColor: "rgba(255,255,255,0.07)" }}>
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/images/logo.png" alt="UMADESPA" width={130} height={36} priority />
        </Link>
        <div className="flex items-center gap-4">
          <span style={{ color: "rgba(245,240,232,0.45)", fontFamily: "var(--font-barlow-condensed)", fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase" }}>
            Congresso 2025
          </span>
          {totalItems > 0 && (
            <Link href="/#checkout"
              className="flex items-center gap-2 px-3 py-1.5 rounded-sm text-white text-sm font-semibold transition-all"
              style={{ background: "var(--laranja)", fontFamily: "var(--font-oswald)", letterSpacing: "1px" }}>
              🛒 {totalItems} {totalItems === 1 ? "peça" : "peças"}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
