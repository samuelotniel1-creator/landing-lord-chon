import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Dela_Gothic_One } from "next/font/google";
import "./globals.css";

const display = Dela_Gothic_One({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const body = Bricolage_Grotesque({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: "Lord-Chon | Tejuino, tuba y botanas preparadas para fiestas en Puerto Vallarta",
  description:
    "Paquetes de tejuino, tuba, chicharrones preparados, Tostilocos y Maruchan para cumpleaños, XV años, bodas y eventos en Puerto Vallarta. Cotiza por WhatsApp.",
  openGraph: {
    title: "Lord-Chon · Despierta el poder de tu fiesta",
    description:
      "Tejuino, tuba, chicharrones preparados y Tostilocos para tu evento en Puerto Vallarta. Cotiza por WhatsApp.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#140a0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
