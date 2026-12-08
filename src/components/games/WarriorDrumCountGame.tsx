import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Music, RotateCcw } from 'lucide-react';
import { VillageDrum } from '../illustrations/PetitWarriorAssets';

const TARGETS = [3, 5, 2, 6, 4];

export function WarriorDrumCountGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [beats, setBeats] = useState(0);
  const [lastBounce, setLastBounce] = useState(0);
  const [finished, setFinished] = useState(false);

  const target = TARGETS[roundIdx];
  const solved = beats === target;
  const tooMany = beats > target;

  const tapDrum = () => {
    if (solved) return;
    if (beats >= 6) return;
    setBeats((b) => b + 1);
    setLastBounce((n) => n + 1);
  };

  const resetBeats = () => {
    setBeats(0);
  };

  const next = () => {
    if (roundIdx + 1 < TARGETS.length) {
      setRoundIdx((r) => r + 1);
      setBeats(0);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setBeats(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#D97706] text-white flex items-center justify-center mx-auto">
          <Music className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#92400E]">
          Bravo ! Tu joues du tambour en rythme jusqu’à 6 !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#D97706] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#B45309] active:scale-95 transition-transform cursor-pointer"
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
            Rythme {roundIdx + 1} sur {TARGETS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Tape exactement{' '}
            <span className="text-[#D97706] tabular-nums">{target}</span> fois sur le tambour !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            {tooMany
              ? 'Oups, un coup en trop ! Remets le tambour à zéro pour réessayer.'
              : 'Compte chaque « boum » qui apparaît au-dessus du tambour.'}
          </p>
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

      {/* Beat bubbles & Drum stage */}
      <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-3xl p-6 text-center space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {Array.from({ length: Math.max(target, beats) }, (_, idx) => {
            const active = idx < beats;
            const isExtra = idx >= target;
            return (
              <motion.div
                key={idx}
                animate={active ? { scale: [0.85, 1.15, 1] } : { scale: 1 }}
                className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center font-display font-extrabold text-lg tabular-nums ${
                  active
                    ? isExtra
                      ? 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
                      : 'bg-[#D97706] border-[#92400E] text-white'
                    : 'bg-white border-dashed border-[#D97706]/50 text-[#92400E]/40'
                }`}
              >
                {idx + 1}
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center">
          <motion.button
            type="button"
            key={lastBounce}
            onClick={tapDrum}
            disabled={solved || beats >= 6}
            whileTap={{ scale: 0.92 }}
            animate={{ scale: [0.95, 1.06, 1] }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-3xl bg-white border-2 border-[#FDE68A] hover:border-[#D97706] shadow-sm cursor-pointer disabled:cursor-default"
            aria-label="Taper sur le tambour"
          >
            <svg viewBox="0 0 130 105" className="w-40 h-32">
              <g transform="translate(65, 58)">
                <VillageDrum scale={1.35} />
              </g>
            </svg>
            <span className="block font-display font-bold text-[#92400E] text-lg">
              {solved ? 'Boum ! Rythme parfait !' : 'Taper : Boum !'}
            </span>
          </motion.button>
        </div>

        {tooMany && (
          <button
            type="button"
            onClick={resetBeats}
            className="min-h-[46px] px-5 py-2 rounded-xl bg-[#FEE2E2] border-2 border-[#FCA5A5] text-[#991B1B] font-display font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Remettre à zéro
          </button>
        )}
      </div>

      {solved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-2xl p-4"
        >
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>Bravo ! Tu as tapé exactement {target} coups sur le tambour !</span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {roundIdx + 1 < TARGETS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
