import WorkoutSession from "@/components/WorkoutSession";
import { program } from "@/data/exercices";
import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";

// Optionnel : Ajout de métadonnées pour le SEO statique
export const metadata: Metadata = {
  title: "FitTrack | Performance Dashboard",
  description: "Optimisation de la masse et de la force. Suivez vos blocs de programmation.",
};

export default function GymProgramPage() {
  // Cette logique de slug est calculée au build, donc elle reste statique
  const getSlug = (day: string) => 
    day.toLowerCase().replace(/\s+/g, '').replace(/\+/g, '-').replace(/é/g, 'e');

  return (
    <main className="min-h-screen text-zinc-50 antialiased selection:bg-amber-500 selection:text-zinc-950 relative overflow-hidden">
      {/* Halo lumineux */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-gradient-to-b from-amber-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <div className="h-28 w-auto flex items-center ">
            <Image 
              src="/logo1.png" 
              width={300} 
              height={100} 
              alt="Logo de FitTrack" 
              className="w-full h-full object-contain" 
              priority // Ajouté pour optimiser le chargement immédiat du logo
            />
          </div>
          <p className="mt-3 text-zinc-400 text-sm sm:text-base max-w-md px-6 mx-auto font-light">
            Optimisation de la masse et de la force. Suivez vos blocs de programmation.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {Object.keys(program).map((day) => (
            <Link 
              key={day}
              href={`/exercices/${getSlug(day)}`}
              className="group relative block p-6 bg-zinc-900/60 border border-zinc-800/80 rounded-xl hover:border-amber-500/40 transition-all duration-300 backdrop-blur-sm shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Focus Target</span>
              <h3 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors uppercase tracking-tight">{day}</h3>
              <div className="mt-4 text-xs text-amber-500 font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Ouvrir l'entraînement <span>→</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="space-y-16">
          {Object.entries(program).map(([day, sectionData]) => (
            <div key={day} className="bg-zinc-900/20 border border-zinc-900/60 rounded-2xl p-2 sm:p-8 backdrop-blur-sm">
              <WorkoutSession 
                title={day} 
                sectionData={sectionData} 
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}