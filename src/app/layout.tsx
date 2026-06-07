import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Qué Detalle — La experiencia de regalar",
  description:
    "Kits experienciales y joyería para parejas que quieren transformar momentos cotidianos en recuerdos inolvidables, llenos de complicidad y emoción.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-pearl text-burgundy antialiased">
        {children}
      </body>
    </html>
  );
}
