import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Camisa Congresso UMADESPA 2025",
  description: "A camisa oficial do Congresso UMADESPA 2025 — Unidos pelo Espírito Santo. Efésios 4:3-4",
  keywords: ["UMADESPA", "congresso", "camisa", "2025", "espírito santo"],
  openGraph: {
    title: "Camisa Congresso UMADESPA 2025",
    description: "Unidos pelo Espírito Santo — Ef 4:3-4",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
