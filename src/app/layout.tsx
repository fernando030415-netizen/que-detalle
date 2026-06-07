import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

// Fraunces — serif moderna y "óptica" (varía de peso/tamaño con elegancia,
// como las fuentes display de Apple). Da el toque "bonito" y cuidado.
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

// Inter — sans-serif limpia y neutral, muy cercana al espíritu de SF Pro.
const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Qué Detalle — La experiencia de regalar",
  description:
    "Kits experienciales y joyería de alto valor para parejas que quieren transformar momentos cotidianos en recuerdos inolvidables.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[--color-cream] text-[--color-ink] antialiased">
        {children}
      </body>
    </html>
  );
}
