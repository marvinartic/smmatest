import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar"; // <-- Import de la navbar

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vizion - Ingénierie & Design",
  description: "Pas juste un site. Un actif.",
  icons: {
    icon: "/favicon.ico.svg", // Assure-toi que le nom correspond exactement à ton fichier dans le dossier "public"
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} bg-white antialiased`}>
        {/* LA NAVBAR GLOBALE EST ICI */}
        <Navbar />
        
        {/* Le contenu des pages (Accueil, Projets, etc.) s'affiche ici */}
        {children}
      </body>
    </html>
  );
}