import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import {
  FluffyDog,
  TallGrassCluster,
  WoodenShield,
  YellowFlower,
} from '../illustrations/PetitWarriorAssets';

type PairItemKind = 'shield' | 'dog' | 'flower';

interface CardSlot {
  id: string;
  kind: PairItemKind;
  label: string;
}

const ROUNDS: CardSlot[][] = [
  [
    { id: 'a1', kind: 'shield', label: 'Bouclier' },
    { id: 'b1', kind: 'dog', label: 'Petit chien' },
    { id: 'a2', kind: 'shield', label: 'Bouclier' },
    { id: 'b2', kind: 'dog', label: 'Petit chien' },
  ],
  [
    { id: 'c1', kind: 'flower', label: 'Fleur' },
    { id: 'a1', kind: 'shield', label: 'Bouclier' },
    { id: 'b1', kind: 'dog', label: 'Petit chien' },
    { id: 'a2', kind: 'shield', label: 'Bouclier' },
    { id: 'c2', kind: 'flower', label: 'Fleur' },
    { id: 'b2', kind: 'dog', label: 'Petit chien' },
  ],
  [
    { id: 'b1', kind: 'dog', label: 'Petit chien' },
    { id: 'c1', kind: 'flower', label: 'Fleur' },
    { id: 'a1', kind: 'shield', label: 'Bouclier' },
    { id: 'b2', kind: 'dog', label: 'Petit chien' },
    { id: 'a2', kind: 'shield', label: 'Bouclier' },
    { id: 'c2', kind: 'flower', label: 'Fleur' },
  ],
];

export function WarriorShieldPairsGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedKinds, setMatchedKinds] = useState<PairItemKind[]>([]);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  const cards = ROUNDS[roundIdx];
  const uniqueKindsCount = new Set(cards.map((c) => c.kind)).size;
  const roundSolved = matchedKinds.length === uniqueKindsCount;

  const handleCardTap = (card: CardSlot) => {
    if (locked || roundSolved) return;
    if (matchedKinds.includes(card.kind) || flippedIds.includes(card.id)) return;

    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const first = cards.find((c) => c.id === nextFlipped[0]);
      const second = cards.find((c) => c.id === nextFlipped[1]);
      if (first && second && first.kind === second.kind) {
        setMatchedKinds((prev) => [...prev, first.kind]);
        setFlippedIds([]);
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setFlippedIds([]);
      setMatchedKinds([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setFlippedIds([]);
    setMatchedKinds([]);
    setLocked(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#EFF6FF] border-2 border-[#BFDBFE] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center mx-auto">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1E40AF]">
          Bravo ! Tu as une super mémoire dans les hautes herbes !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#2563EB] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#1D4ED8] active:scale-95 transition-transform cursor-pointer"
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
            Clairière {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Soulève les hautes herbes pour retrouver les paires identiques !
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

      <div
        className={`grid gap-4 ${
          cards.length === 4 ? 'grid-cols-2 max-w-md mx-auto' : 'grid-cols-2 sm:grid-cols-3'
        }`}
      >
        {cards.map((card) => {
          const isRevealed =
            flippedIds.includes(card.id) || matchedKinds.includes(card.kind);
          const isMatched = matchedKinds.includes(card.kind);

          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => handleCardTap(card)}
              whileTap={!isRevealed ? { scale: 0.95 } : undefined}
              className={`min-h-[144px] rounded-3xl p-4 border-2 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
                isMatched
                  ? 'bg-[#F0FFF4] border-[#2F855A]'
                  : isRevealed
                    ? 'bg-[#EFF6FF] border-[#2563EB]'
                    : 'bg-[#ECFDF5] border-[#A7F3D0] hover:border-[#2563EB]'
              }`}
            >
              {isRevealed ? (
                <motion.div
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="flex flex-col items-center gap-1"
                >
                  <svg viewBox="0 0 100 84" className="w-24 h-20">
                    {card.kind === 'shield' && (
                      <g transform="translate(50, 42)">
                        <WoodenShield scale={1} />
                      </g>
                    )}
                    {card.kind === 'dog' && (
                      <g transform="translate(12, 10)">
                        <FluffyDog facing="right" />
                      </g>
                    )}
                    {card.kind === 'flower' && (
                      <g transform="translate(50, 34)">
                        <YellowFlower scale={1.35} />
                      </g>
                    )}
                  </svg>
                  <span className="font-display font-bold text-sm text-[#2B2520]">
                    {card.label}
                  </span>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <svg viewBox="0 0 100 72" className="w-24 h-16">
                    <TallGrassCluster x={50} y={40} scale={1.15} />
                  </svg>
                  <span className="text-xs font-semibold text-[#1E5C3D]">
                    Regarder ici
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {roundSolved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-2xl p-4"
        >
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>Bravo ! Tu as retrouvé toutes les paires dans les herbes !</span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {roundIdx + 1 < ROUNDS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
