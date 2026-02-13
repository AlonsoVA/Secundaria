import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sec-medina.edu.mx"), // cambia por tu dominio real
  title: {
    default: "SEC-MEDINA | Plataforma Escolar",
    template: "%s | SEC-MEDINA",
  },
  description:
    "Sistema web para gestión de secundaria con enfoque en privacidad, seguridad y cumplimiento normativo.",
  keywords: [
    "plataforma escolar",
    "sistema secundaria",
    "gestión académica",
    "seguridad de datos",
    "control escolar",
  ],
  authors: [{ name: "SEC-MEDINA" }],
  creator: "SEC-MEDINA",

  openGraph: {
    title: "SEC-MEDINA | Plataforma Escolar",
    description:
      "Sistema integral de gestión escolar con enfoque en seguridad y protección de datos.",
    url: "https://sec-medina.edu.mx",
    siteName: "SEC-MEDINA",
    locale: "es_MX",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SEC-MEDINA | Plataforma Escolar",
    description:
      "Plataforma institucional para control académico y protección de datos.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d5f73",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <link rel="icon" href="/favicon.ico" />
      </head>

      <body className="antialiased min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
