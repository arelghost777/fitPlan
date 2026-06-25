import { Exercise } from "@/types";
import ExerciseCard from "./ExerciseCard";

export default function WorkoutSession({ title, sectionData }: { title: string; sectionData: Record<string, unknown[]> }) {
  return (
    <section>
      {title && (
        <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight italic border-l-4 border-amber-500 pl-4 mb-8">
          {title}
        </h2>
      )}
      
      {Object.entries(sectionData).map(([muscleGroup, exercises]) => (
        <div key={muscleGroup} className="mb-10 last:mb-0">
          <h3 className="text-xs font-bold tracking-widest uppercase mb-4 bg-red-500 border border-zinc-800 px-3 py-2 rounded-lg inline-block">
            {muscleGroup}
          </h3>
          <div className="grid gap-4 sm:grid-cols-1">
            {(exercises as Exercise[]).map((ex, i) => (
              <ExerciseCard key={i} exercise={ex} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}