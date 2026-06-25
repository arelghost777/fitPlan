import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Améliore le rendu de la police
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Configuration du viewport pour un bon affichage mobile
export const viewport: Viewport = {
  themeColor: "#f59e0b", // Couleur de la barre d'outils mobile (amber-500)
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://votre-site.com"), // Remplacez par votre domaine
  title: {
    default: "FitTrack | Programme d'entraînement personnalisé",
    template: "%s | FitTrack",
  },
  description: "Optimisez vos performances avec FitTrack. Découvrez nos programmes d'entraînement complets pour la musculation, la force et la prise de masse.",
  keywords: ["musculation", "entraînement", "fitness", "programme force", "FitTrack"],
  authors: [{ name: "Votre Nom/Entreprise" }],
  openGraph: {
    title: "FitTrack | Performance & Musculation",
    description: "Le dashboard ultime pour suivre vos blocs de programmation sportive.",
    url: "https://votre-site.com",
    siteName: "FitTrack",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr" // Changé de 'en' à 'fr' pour le SEO francophone
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-50">
        {children}
      </body>
    </html>
  );
}