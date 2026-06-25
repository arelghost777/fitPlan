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
  metadataBase: new URL("https://fit-track-byghost.vercel.app"),
  title: {
    default: "FitTrack | Programme d'entraînement personnalisé",
    template: "%s | FitTrack",
  },
  description: "Optimisez vos performances avec FitTrack. Découvrez nos programmes d'entraînement complets pour la musculation, la force et la prise de masse.",
  keywords: ["musculation", "entraînement", "fitness", "programme force", "FitTrack"],
  authors: [{ name: "Arel Tohoubi" }],
  
  // Configuration Open Graph complète
  openGraph: {
    title: "FitTrack | Performance & Musculation",
    description: "Le dashboard ultime pour suivre vos blocs de programmation sportive.",
    url: "https://fit-track-byghost.vercel.app",
    siteName: "FitTrack",
    locale: "fr_FR",
    type: "website",
    // Ajout de l'image de partage (créez un fichier og-image.png dans /public)
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
        alt: "FitTrack - Dashboard de performance",
      },
    ],
  },

  // Configuration Twitter (pour que le partage soit aussi beau sur X)
  twitter: {
    card: "summary_large_image",
    title: "FitTrack | Performance & Musculation",
    description: "Le dashboard ultime pour suivre vos blocs de programmation sportive.",
    images: ["/og-image.png"], // Même image que pour OpenGraph
    creator: "@votre_handle", // Optionnel : votre pseudo Twitter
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