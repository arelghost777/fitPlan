export interface Exercise {
  name: string;
  reps: string;
  force: string;
  level: string;
  mechanic: string;
  equipment: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  category: string;
  images?: string[];
}

export interface WorkoutSection {
  Pecs: Exercise[];
  Triceps: Exercise[];
}

export interface Program {
  "Pectoraux + Triceps": WorkoutSection;
  "Dos + Épaules": Record<string, Exercise[]>;
  "Jambes + Biceps": Record<string, Exercise[]>;
}
