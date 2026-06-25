import { notFound } from 'next/navigation';
import Link from 'next/link';
import WorkoutSession from "@/components/WorkoutSession";
import { program } from "@/data/exercices";

export default async function WorkoutPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;

  // On cherche la clé originale dans l'objet program en transformant les clés 
  // exactement comme sur la page d'accueil pour faire correspondre le slug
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

  const sessionData = program[matchedKey as keyof typeof program];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation retour */}
        <Link 
          href="/" 
          className="inline-flex items-center text-amber-500 hover:text-white transition-all duration-300 mb-8 font-bold text-xs uppercase tracking-widest"
        >
          <span className="mr-2">←</span> Retour au Dashboard
        </Link>

        {/* Header de séance */}
        <header className="mb-12 border-b border-zinc-800 pb-8">
          <h1 className="text-5xl sm:text-6xl font-black italic uppercase tracking-tighter text-white">
            {matchedKey}
          </h1>
          <p className="text-zinc-500 mt-4 uppercase text-sm tracking-widest font-light">
            Séance d'entraînement ciblée
          </p>
        </header>

        {/* Contenu dynamique */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 sm:p-10 backdrop-blur-sm shadow-2xl">
          <WorkoutSession 
            title="" 
            sectionData={sessionData} 
          />
        </div>

      </div>
    </main>
  );
}