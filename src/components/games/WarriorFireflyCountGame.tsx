import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import { FireflyDot } from '../illustrations/PetitWarriorAssets';

const ROUNDS = [3, 5, 4, 6];

export function WarriorFireflyCountGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [litIds, setLitIds] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const target = ROUNDS[roundIdx];
  const solved = litIds.length === target;

  const toggleFirefly = (id: number) => {
    if (solved) return;
    if (litIds.includes(id)) {
      setLitIds((prev) => prev.filter((x) => x !== id));
    } else if (litIds.length < target) {
      setLitIds((prev) => [...prev, id]);
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setLitIds([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setLitIds([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F5F3FF] border-2 border-[#DDD6FE] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#7C3AED] text-white flex items-center justify-center mx-auto">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#5B21B6]">
          Bravo ! Tu as allumé et compté toutes les lucioles du pré !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#7C3AED] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#6D28D9] active:scale-95 transition-transform cursor-pointer"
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
            Nuit {roundIdx + 1} sur {ROUNDS.length} · Allumées :{' '}
            <strong className="text-[#7C3AED] tabular-nums">{litIds.length}</strong> / {target}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Allume exactement <span className="text-[#7C3AED] tabular-nums">{target}</span> lucioles dans le ciel du soir !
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

      <div className="bg-[#312E81] border-4 border-[#DDD6FE] rounded-3xl p-6 grid grid-cols-3 sm:grid-cols-6 gap-4">
        {[0, 1, 2, 3, 4, 5].map((id) => {
          const lit = litIds.includes(id);
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => toggleFirefly(id)}
              whileTap={{ scale: 0.92 }}
              className={`h-24 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                lit
                  ? 'bg-[#4338CA] border-[#FDE047]'
                  : 'bg-[#1E1B4B]/60 border-[#6366F1]/40 hover:border-[#A5B4FC]'
              }`}
            >
              <svg viewBox="-25 -25 50 50" className="w-12 h-12">
                <FireflyDot scale={lit ? 1.15 : 0.55} />
              </svg>
              <span className="text-xs font-display font-bold text-white/90">
                {lit ? 'Allumée' : 'Éteinte'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {solved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-2xl p-4"
        >
          <div className="flex items-center gap-3 text-[#236644] font-bold">
            <Check className="w-6 h-6 shrink-0" />
            <span>Magnifique ! Il y a bien {target} lucioles qui brillent !</span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] cursor-pointer"
          >
            {roundIdx + 1 < ROUNDS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
