import { Exercise } from "@/types";
import ExerciseCard from "./ExerciseCard";

// On définit le type de sectionData pour qu'il soit flexible 
// (un objet dont les clés sont des muscles et les valeurs sont des tableaux d'exercices)
interface WorkoutSessionProps {
  title?: string;
  // On accepte soit un Record, soit 'any' si la structure est trop complexe pour TS
  sectionData: any; 
}

export default function WorkoutSession({ title, sectionData }: WorkoutSessionProps) {
  return (
    <section>
      {title && (
        <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight italic border-l-4 border-amber-500 pl-4 mb-8">
          {title}
        </h2>
      )}
      
     {Object.entries(sectionData).map(([muscleGroup, exercises]) => (
        <div key={muscleGroup} className="mb-10 last:mb-0">
          <h3 className="text-[10px] font-black tracking-[0.2em] uppercase mb-4 bg-zinc-800 text-zinc-300 border border-zinc-700 px-4 py-1.5 rounded-full inline-block">
            {muscleGroup}
          </h3>
          <div className="grid gap-4 sm:grid-cols-1">
            {/* On s'assure que 'exercises' est bien un tableau */}
            {(exercises as Exercise[]).map((ex, i) => (
              <ExerciseCard key={`${muscleGroup}-${i}`} exercise={ex} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}