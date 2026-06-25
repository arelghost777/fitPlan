import { notFound } from 'next/navigation';
import Link from 'next/link';
import WorkoutSession from "@/components/WorkoutSession";
import { program } from "@/data/exercices";

// Correction : Dans Next.js 15+, params doit être traité comme une promesse
export default async function WorkoutPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  // On attend les params
  const { slug } = await params;

  // Recherche de la clé correspondante
  const matchedKey = Object.keys(program).find((day) => {
    const generatedSlug = day
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/\+/g, '-')
      .replace(/é/g, 'e');
    return generatedSlug === slug;
  });

  if (!matchedKey) {
    notFound();
  }

  // Correction : On extrait uniquement les données de la séance trouvée
  const sessionData = program[matchedKey as keyof typeof program];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        <Link 
          href="/" 
          className="inline-flex items-center text-amber-500 hover:text-white transition-all duration-300 mb-8 font-bold text-xs uppercase tracking-widest"
        >
          <span className="mr-2">←</span> Retour au Dashboard
        </Link>

        <header className="mb-12 border-b border-zinc-800 pb-8">
          <h1 className="text-5xl sm:text-6xl font-black italic uppercase tracking-tighter text-white">
            {matchedKey}
          </h1>
          <p className="text-zinc-500 mt-4 uppercase text-sm tracking-widest font-light">
            Séance d'entraînement ciblée
          </p>
        </header>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 sm:p-10 backdrop-blur-sm shadow-2xl">
          <WorkoutSession 
            title={matchedKey} 
            sectionData={sessionData} 
          />
        </div>

      </div>
    </main>
  );
}