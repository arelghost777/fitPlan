'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Exercise } from "@/types";

export default function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);

  useEffect(() => {
    if (exercise.images && exercise.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev === 0 ? 1 : 0));
      }, 900);
      return () => clearInterval(interval);
    }
  }, [exercise.images]);

  // Rendu du Modal via Portal
  const modalContent = mounted && showModal ? createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
      onClick={() => setShowModal(false)}
    >
      <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
        <img 
          src={exercise.images?.[currentImageIndex]} 
          alt="Vue agrandie" 
          className="w-full h-auto rounded-xl shadow-2xl border border-zinc-700" 
        />
        <button 
          onClick={() => setShowModal(false)}
          className="absolute -top-12 right-0 text-white font-bold uppercase tracking-widest hover:text-amber-500 transition-colors"
        >
          Fermer [✕]
        </button>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <>
      {modalContent}
      
      <div className="group border border-zinc-800/80 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-zinc-700/80 transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-6 items-start overflow-hidden">
        
        {/* Zone Image */}
        {exercise.images && exercise.images.length > 0 && (
          <div 
            onClick={() => setShowModal(true)}
            className="md:col-span-3 relative w-full h-36 overflow-hidden rounded-l-xl bg-zinc-950 border-r border-zinc-800 cursor-pointer group/image"
          >
            {exercise.images.map((src, index) => (
              <div key={src} className={`absolute inset-0 transition-opacity duration-500 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}>
                <img src={src} alt={exercise.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
        
        {/* Contenu */}
        <div className={`${exercise.images && exercise.images.length > 0 ? 'md:col-span-9 p-5' : 'md:col-span-12 p-5'}`}>
          <div className="flex items-center justify-between gap-2 mb-8">
            <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-amber-400 transition-colors">
              {exercise.name}
            </h4>
            <span className="bg-amber-500/10 border border-amber-500/50 text-amber-500 font-black px-3 py-1 rounded text-xs italic uppercase tracking-wider">
              {exercise.reps}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 my-2.5 text-[11px] font-medium tracking-wide uppercase text-zinc-400">
            <span className="text-zinc-200 font-bold">{exercise.mechanic}</span>
            <span>•</span>
            <span>Cible: {exercise.primaryMuscles.join(", ")}</span>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 px-3 py-1.5 border border-zinc-700 bg-zinc-950/50 hover:bg-zinc-800 rounded-lg text-[10px] font-bold text-amber-500 uppercase tracking-widest flex items-center gap-2 transition-all"
          >
            {isExpanded ? "▲ Replier les instructions" : "▼ Voir les instructions"}
          </button>

          <div className={`mt-4 border-t border-zinc-800/60 pt-4 transition-all duration-500 ease-in-out overflow-hidden ${
            isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pt-0 border-none"
          }`}>
            <ol className="list-decimal ml-4 space-y-2 text-xs text-zinc-400 leading-relaxed">
              {exercise.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </>
  );
}