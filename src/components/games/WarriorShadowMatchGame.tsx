import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, RotateCcw } from 'lucide-react';
import {
  RedApple,
  SquirrelCharacter,
  VillageDrum,
  WoodenShield,
} from '../illustrations/PetitWarriorAssets';

type ShadowSubject = 'squirrel' | 'shield' | 'drum' | 'apple';

interface ShadowRound {
  target: ShadowSubject;
  label: string;
  choices: { id: ShadowSubject; name: string }[];
}

const SHADOW_ROUNDS: ShadowRound[] = [
  {
    target: 'squirrel',
    label: 'Un petit écureuil pressé',
    choices: [
      { id: 'squirrel', name: 'L’écureuil' },
      { id: 'drum', name: 'Le tambour' },
      { id: 'apple', name: 'La pomme' },
    ],
  },
  {
    target: 'drum',
    label: 'Le tambour du village',
    choices: [
      { id: 'shield', name: 'Le bouclier' },
      { id: 'drum', name: 'Le tambour' },
      { id: 'squirrel', name: 'L’écureuil' },
    ],
  },
  {
    target: 'apple',
    label: 'Une grosse pomme rouge',
    choices: [
      { id: 'apple', name: 'La pomme' },
      { id: 'squirrel', name: 'L’écureuil' },
      { id: 'shield', name: 'Le bouclier' },
    ],
  },
  {
    target: 'shield',
    label: 'Le petit bouclier en bois',
    choices: [
      { id: 'drum', name: 'Le tambour' },
      { id: 'apple', name: 'La pomme' },
      { id: 'shield', name: 'Le bouclier' },
    ],
  },
];

function ShadowShape({ subject, revealed }: { subject: ShadowSubject; revealed: boolean }) {
  if (revealed) {
    return (
      <svg viewBox="0 0 120 110" className="w-32 h-28 mx-auto">
        {subject === 'squirrel' && (
          <g transform="translate(24, 24) scale(1.1)">
            <SquirrelCharacter facing="right" />
          </g>
        )}
        {subject === 'shield' && (
          <g transform="translate(60, 55)">
            <WoodenShield scale={1.1} />
          </g>
        )}
        {subject === 'drum' && (
          <g transform="translate(60, 62)">
            <VillageDrum scale={1.1} />
          </g>
        )}
        {subject === 'apple' && (
          <g transform="translate(60, 62)">
            <RedApple scale={1.45} />
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 110" className="w-32 h-28 mx-auto">
      {subject === 'squirrel' && (
        <g fill="#134E4A" transform="translate(24, 24) scale(1.1)">
          <path d="M 20 46 C 0 42, -2 12, 16 8 C 28 6, 30 22, 22 32 Z" />
          <ellipse cx="34" cy="44" rx="14" ry="15" />
          <circle cx="42" cy="24" r="13" />
          <polygon points="33,14 36,2 42,12" />
          <polygon points="44,12 49,2 51,14" />
        </g>
      )}
      {subject === 'shield' && (
        <g fill="#134E4A" transform="translate(60, 55)">
          <circle cx="0" cy="0" r="37" />
        </g>
      )}
      {subject === 'drum' && (
        <g fill="#134E4A" transform="translate(60, 62)">
          <path d="M -37 -10 L -32 30 Q 0 40 32 30 L 37 -10 Z" />
          <line x1="-26" y1="-32" x2="-4" y2="-10" stroke="#134E4A" strokeWidth="6" strokeLinecap="round" />
          <line x1="26" y1="-32" x2="6" y2="-10" stroke="#134E4A" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
      {subject === 'apple' && (
        <g fill="#134E4A" transform="translate(60, 62) scale(1.45)">
          <path d="M 0 -18 Q 3 -28 8 -30" fill="none" stroke="#134E4A" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="10" cy="-24" rx="9" ry="4.5" transform="rotate(-20 10 -24)" />
          <path d="M 0 -16 C -18 -20, -24 6, -12 18 C -4 24, 0 20, 0 20 C 0 20, 4 24, 12 18 C 24 6, 18 -20, 0 -16 Z" />
        </g>
      )}
    </svg>
  );
}

export function WarriorShadowMatchGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = SHADOW_ROUNDS[roundIdx];

  const handlePick = (id: ShadowSubject) => {
    if (solved) return;
    if (id === current.target) {
      setSolved(true);
    } else {
      setShakeId(id);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const next = () => {
    if (roundIdx + 1 < SHADOW_ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F0FDFA] border-2 border-[#99F6E4] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#0F766E] text-white flex items-center justify-center mx-auto">
          <Eye className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#115E59]">
          Bravo ! Tu n’as plus peur des ombres : tu sais regarder de plus près !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#0F766E] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#0D9488] active:scale-95 transition-transform cursor-pointer"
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
            Ombre {roundIdx + 1} sur {SHADOW_ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Regarde de plus près : à qui appartient cette ombre près de la forêt ?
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

      {/* Shadow Box */}
      <div className="bg-[#F0FDFA] border-2 border-[#99F6E4] rounded-3xl p-6 text-center space-y-2">
        <ShadowShape subject={current.target} revealed={solved} />
        <p className="text-sm font-semibold text-[#115E59]">
          {solved
            ? `C’était ${current.label.toLowerCase()} !`
            : 'Clique sur le bon dessin pour éclairer l’ombre.'}
        </p>
      </div>

      {/* 3 Illustrated Choices */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {current.choices.map((choice) => {
          const isShaking = shakeId === choice.id;
          const isChosen = solved && choice.id === current.target;
          return (
            <motion.button
              key={choice.id}
              type="button"
              onClick={() => handlePick(choice.id)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`rounded-3xl p-4 border-2 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#0F766E] text-[#2B2520]'
              }`}
            >
              <ShadowShape subject={choice.id} revealed />
              <span className="font-display font-bold text-lg">{choice.name}</span>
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
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>Bravo ! En regardant de plus près, c’est {current.label.toLowerCase()} !</span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {roundIdx + 1 < SHADOW_ROUNDS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
