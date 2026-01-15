import type { Metadata } from "next";
import {
  Playfair_Display as PlayfairDisplay,
  Work_Sans as WorkSans,
} from "next/font/google";
import "./globals.css";

const playfair = PlayfairDisplay({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const workSans = WorkSans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Guia da Beleza Express | Make perfeita em 10 minutos",
  description:
    "Descubra um método rápido, acessível e natural para fazer uma make perfeita em 10 minutos, sem gastar com produtos caros.",
  openGraph: {
    title: "Guia da Beleza Express",
    description:
      "Método simples para uma maquiagem leve e natural em apenas 10 minutos. Acesso imediato, vídeos curtos e bônus exclusivos.",
    url: "https://agentic-a7f8ecef.vercel.app",
    siteName: "Guia da Beleza Express",
    locale: "pt_BR",
    type: "website",
  },
  metadataBase: new URL("https://agentic-a7f8ecef.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${playfair.variable} ${workSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
