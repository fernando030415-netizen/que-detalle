import type { Metadata } from "next";
import { Playfair_Display, Montserrat, Anton } from "next/font/google";
import "./globals.css";

// Playfair Display — la serif romántica y editorial de la identidad de marca.
const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Montserrat — la sans-serif cálida y geométrica de la identidad de marca.
const body = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

// Anton — tipografía de "afiche", solo para el carrusel 3D de productos:
// un contraste deliberado y audaz frente a la serif editorial de la marca.
const poster = Anton({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Qué Detalle — La experiencia de regalar",
  description:
    "Anchetas, flores y regalos para parejas — y una app que las ayuda a comunicarse mejor, transformando lo cotidiano en recuerdos inolvidables.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${poster.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-pearl text-burgundy antialiased">
        {children}
      </body>
    </html>
  );
}
