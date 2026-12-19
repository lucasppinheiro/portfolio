import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const title = "Lucas Pinheiro | Desenvolvedor Full Stack";
const description = "Portfólio de Lucas Pinheiro, desenvolvedor Full Stack: aplicações web com React e TypeScript, APIs em Node.js, Java e .NET, testes automatizados e demonstrações online.";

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
  return <html lang="pt-BR" className={`${inter.variable} ${dmMono.variable}`}><body>{children}</body></html>;
}
