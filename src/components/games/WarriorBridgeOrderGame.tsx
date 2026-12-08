import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Check, RotateCcw } from 'lucide-react';

const PLANKS = [4, 1, 6, 2, 5, 3];

export function WarriorBridgeOrderGame() {
  const [nextNumber, setNextNumber] = useState(1);
  const [shakeNum, setShakeNum] = useState<number | null>(null);

  const finished = nextNumber > 6;

  const pickPlank = (num: number) => {
    if (finished || num < nextNumber) return;
    if (num === nextNumber) {
      setNextNumber((n) => n + 1);
    } else {
      setShakeNum(num);
      setTimeout(() => setShakeNum(null), 450);
    }
  };

  const restart = () => {
    setNextNumber(1);
    setShakeNum(null);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#B45309] text-white flex items-center justify-center mx-auto">
          <Award className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#78350F]">
          Bravo ! Tu as construit un pont solide de 1 à 6 !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#B45309] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#92400E] active:scale-95 transition-transform cursor-pointer"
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
            Planche à poser : <strong className="text-[#B45309]">{nextNumber}</strong> sur 6
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Pose les planches du pont dans l’ordre de 1 à 6 !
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

      {/* Bridge progress slots */}
      <div className="bg-[#E0F2FE] border-2 border-[#BAE6FD] rounded-3xl p-5">
        <div className="grid grid-cols-6 gap-2.5">
          {[1, 2, 3, 4, 5, 6].map((slot) => {
            const placed = slot < nextNumber;
            return (
              <div
                key={slot}
                className={`h-20 rounded-xl border-2 flex items-center justify-center font-display font-extrabold text-2xl tabular-nums transition-all ${
                  placed
                    ? 'bg-[#B45309] border-[#78350F] text-white shadow-sm'
                    : 'bg-white/60 border-dashed border-[#0284C7]/40 text-[#0284C7]/50'
                }`}
              >
                {placed ? slot : '?'}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pickable planks */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {PLANKS.map((num) => {
          const isUsed = num < nextNumber;
          const isShaking = shakeNum === num;
          return (
            <motion.button
              key={num}
              type="button"
              disabled={isUsed}
              onClick={() => pickPlank(num)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!isUsed ? { scale: 0.94 } : undefined}
              className={`h-20 rounded-2xl border-2 flex items-center justify-center font-display font-extrabold text-2xl tabular-nums transition-colors cursor-pointer ${
                isUsed
                  ? 'bg-[#F0FFF4] border-[#9AE6B4] text-[#2F855A] opacity-60 cursor-default'
                  : 'bg-[#FEF3C7] border-[#D97706] hover:bg-[#FDE68A] text-[#78350F]'
              }`}
            >
              {isUsed ? <Check className="w-6 h-6" /> : num}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
