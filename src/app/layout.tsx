import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";

import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";

import "./globals.css";

/* Títulos — Inter Tight: o grotesco limpo e compacto do visual "Apple"
   (a mesma família geométrica da referência da hero). */
const display = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display-src",
});

/* Texto corrido — Inter, muito legível em telas pequenas. */
const body = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-body-src",
});

const SITE = "https://studioleandrophotografia.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Studio Leandro Photografia | Fotografia Profissional em São Luís – MA",
  description:
    "Fotografia com luz natural em São Luís – MA: casamento civil, ensaios de gestante e casal, chá revelação, aniversários, corridas, shows e eventos. Agende pelo WhatsApp.",
  alternates: { canonical: "/" },
  keywords: ["fotógrafo São Luís", "fotografia de casamento São Luís", "ensaio gestante São Luís", "fotografia esportiva", "fotos de maratona", "fotografia de eventos", "Studio Leandro Photografia"],
  twitter: { card: "summary_large_image" },
  openGraph: {
    title: "Studio Leandro Photografia",
    description: "Capturamos o que importa. Fotografia com luz natural em São Luís – MA.",
    images: ["/photos/ensaio-praia-danca.webp"],
    locale: "pt_BR",
    type: "website",
    url: "/",
    siteName: "Studio Leandro Photografia",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0c0b",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // o tema (diurno/noturno) é aplicado antes da primeira pintura pelo script abaixo
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`} data-theme="night" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      {/* extensões do navegador injetam atributos no body */}
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
