import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Gift, RotateCcw } from 'lucide-react';
import { HeartPebble } from '../illustrations/PetitWarriorAssets';

interface PebbleSumRound {
  id: number;
  left: number;
  right: number;
  choices: number[];
}

const ROUNDS: PebbleSumRound[] = [
  { id: 1, left: 2, right: 1, choices: [2, 3, 4] },
  { id: 2, left: 2, right: 2, choices: [3, 4, 5] },
  { id: 3, left: 3, right: 2, choices: [4, 5, 6] },
  { id: 4, left: 3, right: 3, choices: [4, 5, 6] },
];

export function WarriorThankYouPebblesGame() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeVal, setShakeVal] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[idx];
  const answer = current.left + current.right;

  const pick = (val: number) => {
    if (solved) return;
    if (val === answer) {
      setSolved(true);
    } else {
      setShakeVal(val);
      setTimeout(() => setShakeVal(null), 450);
    }
  };

  const next = () => {
    if (idx + 1 < ROUNDS.length) {
      setIdx((i) => i + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F0FDF4] border-2 border-[#BBF7D0] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#15803D] text-white flex items-center justify-center mx-auto">
          <Gift className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#166534]">
          Bravo ! Tu as préparé tous les cailloux-cœurs pour dire Merci !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#15803D] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#166534] active:scale-95 transition-transform cursor-pointer"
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
            Paquet {idx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Petit-Guerrier réunit{' '}
            <span className="text-[#15803D] tabular-nums">{current.left}</span> cailloux rouges et{' '}
            <span className="text-[#D97706] tabular-nums">{current.right}</span> cailloux jaunes. Combien ça fait en tout ?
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

      <div className="bg-[#F0FDF4] border-2 border-[#BBF7D0] rounded-3xl p-6 flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-2xl border border-[#DCFCE7]">
          {Array.from({ length: current.left }, (_, i) => (
            <svg key={i} viewBox="-26 -20 52 40" className="w-12 h-9">
              <HeartPebble painted heartColor="#DC2626" />
            </svg>
          ))}
        </div>

        <span className="font-display font-extrabold text-3xl text-[#15803D]">+</span>

        <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-2xl border border-[#FEF3C7]">
          {Array.from({ length: current.right }, (_, i) => (
            <svg key={i} viewBox="-26 -20 52 40" className="w-12 h-9">
              <HeartPebble painted heartColor="#F59E0B" />
            </svg>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {current.choices.map((val) => {
          const isShaking = shakeVal === val;
          const isChosen = solved && val === answer;
          return (
            <motion.button
              key={val}
              type="button"
              onClick={() => pick(val)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.95 } : undefined}
              className={`h-20 rounded-2xl border-2 font-display font-extrabold text-3xl tabular-nums transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#15803D] text-[#2B2520]'
              }`}
            >
              {val}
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
            <span>
              Oui ! {current.left} + {current.right} = {answer} beaux cailloux Merci !
            </span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] cursor-pointer"
          >
            {idx + 1 < ROUNDS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
