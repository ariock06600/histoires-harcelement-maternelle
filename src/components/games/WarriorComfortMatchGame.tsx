import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import {
  DruidessCharacter,
  FluffyDog,
  OldBardCharacter,
  VillageFriend,
  WarmScarf,
  WarmTeaCup,
} from '../illustrations/PetitWarriorAssets';

interface ComfortPair {
  id: string;
  recipient: string;
  giftLabel: string;
}

const PAIRS: ComfortPair[] = [
  { id: 'bard', recipient: 'Le vieux barde qui a froid', giftLabel: 'Une écharpe chaude' },
  { id: 'dog', recipient: 'Le petit chien tout doux', giftLabel: 'Une caresse tendre' },
  { id: 'druidess', recipient: 'La druidesse souriante', giftLabel: 'Une tisane au miel' },
  { id: 'friend', recipient: 'Les amis du village', giftLabel: 'Un grand câlin d’amitié' },
];

export function WarriorComfortMatchGame() {
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = PAIRS[step];

  const handlePick = (giftId: string) => {
    if (solved) return;
    if (giftId === current.id) {
      setSolved(true);
    } else {
      setShakeId(giftId);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const next = () => {
    if (step + 1 < PAIRS.length) {
      setStep((s) => s + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setStep(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#DB2777] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#9D174D]">
          Bravo ! Tu sais choisir le bon geste tendre pour chaque ami !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#DB2777] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#BE185D] active:scale-95 transition-transform cursor-pointer"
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
            Attention {step + 1} sur {PAIRS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Quel geste tout doux convient pour : <span className="text-[#DB2777]">{current.recipient}</span> ?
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

      <div className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-3xl p-5 flex items-center justify-center">
        <svg viewBox="0 0 220 175" className="w-44 h-36">
          {current.id === 'bard' && (
            <g transform="translate(50, 8)">
              <OldBardCharacter facing="right" />
            </g>
          )}
          {current.id === 'dog' && (
            <g transform="translate(72, 85)">
              <FluffyDog facing="right" />
            </g>
          )}
          {current.id === 'druidess' && (
            <g transform="translate(50, 8)">
              <DruidessCharacter facing="right" />
            </g>
          )}
          {current.id === 'friend' && (
            <g transform="translate(55, 14)">
              <VillageFriend facing="right" tunicColor="#2563EB" />
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PAIRS.map((p) => {
          const isShaking = shakeId === p.id;
          const isChosen = solved && p.id === current.id;
          return (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => handlePick(p.id)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`min-h-[82px] rounded-2xl p-4 border-2 flex items-center gap-3 font-display font-bold text-lg transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#DB2777] text-[#2B2520]'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F8] flex items-center justify-center shrink-0">
                {p.id === 'bard' ? (
                  <svg viewBox="-35 -20 70 60" className="w-10 h-10">
                    <WarmScarf />
                  </svg>
                ) : p.id === 'druidess' ? (
                  <svg viewBox="-30 -40 60 68" className="w-10 h-10">
                    <WarmTeaCup steaming />
                  </svg>
                ) : (
                  <Heart className="w-6 h-6 text-[#DB2777] fill-current" />
                )}
              </div>
              <span>{p.giftLabel}</span>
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
            <span>Quelle belle attention ! {current.giftLabel} fait très plaisir !</span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] cursor-pointer"
          >
            {step + 1 < PAIRS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
