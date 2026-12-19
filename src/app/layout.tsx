import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson", adjustFontFallback: false });

const title = "Lucas Pinheiro | Desenvolvedor Full Stack";
const description = "Lucas Pinheiro, desenvolvedor full stack e estudante de Análise e Desenvolvimento de Sistemas na Universidade Tecnológica Federal do Paraná (UTFPR). Projetos com React, Node.js e Java, todos no ar e com código aberto.";

const siteUrl = "https://lucasppinheiro.github.io/portfolio/";
const previewImage = { url: `${siteUrl}og-image.png`, width: 1200, height: 630, alt: "Lucas Pinheiro, desenvolvedor Full Stack" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: "Lucas Pinheiro", url: siteUrl, images: [previewImage] },
  twitter: { card: "summary_large_image", title, description, images: [previewImage.url] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={atkinson.variable}><body>{children}</body></html>;
}
