import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Waves, Wind } from 'lucide-react';

const TOTAL_BREATHS = 4;

export function WarriorCalmBreathGame() {
  const [breaths, setBreaths] = useState(0);
  const [inhaling, setInhaling] = useState(false);

  const finished = breaths >= TOTAL_BREATHS;

  const doBreath = () => {
    if (inhaling || finished) return;
    setInhaling(true);
    setTimeout(() => {
      setInhaling(false);
      setBreaths((b) => b + 1);
    }, 1500);
  };

  const restart = () => {
    setBreaths(0);
    setInhaling(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F0F9FF] border-2 border-[#BAE6FD] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center mx-auto">
          <Waves className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#075985]">
          Bravo ! Les 4 grandes respirations t’ont apporté un doux calme !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#0284C7] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#0369A1] active:scale-95 transition-transform cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Respiration {breaths} sur {TOTAL_BREATHS}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Aide Petit-Guerrier à faire 4 grandes respirations calmes au bord de la rivière !
          </h3>
        </div>
        <button
          type="button"
          onClick={restart}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D8C7AE] text-[#2B2520] text-sm font-medium flex items-center gap-2 hover:bg-[#FAF6EE] shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      <div className="bg-[#F0F9FF] border-2 border-[#BAE6FD] rounded-3xl p-8 flex flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-3">
          {Array.from({ length: TOTAL_BREATHS }, (_, idx) => (
            <div
              key={idx}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-display font-bold ${
                idx < breaths
                  ? 'bg-[#0284C7] border-[#0369A1] text-white'
                  : 'bg-white border-[#7DD3FC] text-[#0284C7]'
              }`}
            >
              {idx + 1}
            </div>
          ))}
        </div>

        <motion.button
          type="button"
          onClick={doBreath}
          disabled={inhaling}
          animate={inhaling ? { scale: [1, 1.28, 1] } : { scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="w-44 h-44 rounded-full bg-white border-4 border-[#38BDF8] flex flex-col items-center justify-center gap-2 shadow-sm hover:border-[#0284C7] cursor-pointer"
        >
          <Wind className="w-10 h-10 text-[#0284C7]" />
          <span className="font-display font-extrabold text-lg text-[#075985] px-4 text-center">
            {inhaling ? 'J’inspire… puis je souffle…' : 'Respirer doucement'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
