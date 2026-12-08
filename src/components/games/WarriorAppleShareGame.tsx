import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  PetitGuerrierCharacter,
  RedApple,
  VillageFriend,
} from '../illustrations/PetitWarriorAssets';

const TOTAL_APPLES_PER_ROUND = [2, 4, 6, 8];

export function WarriorAppleShareGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [leftBasket, setLeftBasket] = useState(0);
  const [rightBasket, setRightBasket] = useState(0);
  const [finished, setFinished] = useState(false);

  const totalApples = TOTAL_APPLES_PER_ROUND[roundIdx];
  const remaining = totalApples - leftBasket - rightBasket;
  const targetEach = totalApples / 2;
  const solved =
    remaining === 0 && leftBasket === targetEach && rightBasket === targetEach;

  const addLeft = () => {
    if (remaining <= 0 || solved) return;
    setLeftBasket((n) => n + 1);
  };
  const removeLeft = () => {
    if (leftBasket <= 0 || solved) return;
    setLeftBasket((n) => n - 1);
  };

  const addRight = () => {
    if (remaining <= 0 || solved) return;
    setRightBasket((n) => n + 1);
  };
  const removeRight = () => {
    if (rightBasket <= 0 || solved) return;
    setRightBasket((n) => n - 1);
  };

  const next = () => {
    if (roundIdx + 1 < TOTAL_APPLES_PER_ROUND.length) {
      setRoundIdx((r) => r + 1);
      setLeftBasket(0);
      setRightBasket(0);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setLeftBasket(0);
    setRightBasket(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FEF2F2] border-2 border-[#FECACA] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#991B1B]">
          Bravo ! Tu sais partager les pommes exactement en deux parts égales !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#DC2626] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#B91C1C] active:scale-95 transition-transform cursor-pointer"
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
            Partage {roundIdx + 1} sur {TOTAL_APPLES_PER_ROUND.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Partage ces{' '}
            <span className="text-[#DC2626] tabular-nums">{totalApples}</span>{' '}
            pommes rouges en deux parts égales !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Petit-Guerrier et son ami doivent avoir exactement le même nombre de pommes.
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

      {/* Central Crate of remaining apples */}
      <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-3xl p-5 text-center space-y-3">
        <p className="text-sm font-bold text-[#92400E]">
          Pommes à distribuer dans la caisse :{' '}
          <span className="tabular-nums text-lg text-[#DC2626]">{remaining}</span>
        </p>
        <div className="min-h-[60px] flex flex-wrap items-center justify-center gap-3">
          {remaining === 0 ? (
            <span className="text-sm font-semibold text-[#2F855A]">
              {solved
                ? 'Parfait ! La caisse est vide et les deux paniers sont égaux !'
                : 'La caisse est vide : vérifie si les deux paniers ont le même nombre !'}
            </span>
          ) : (
            Array.from({ length: remaining }, (_, i) => (
              <svg key={i} viewBox="0 0 48 56" className="w-11 h-12">
                <g transform="translate(24, 34)">
                  <RedApple scale={0.85} />
                </g>
              </svg>
            ))
          )}
        </div>
      </div>

      {/* Two equal baskets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Left Basket: Petit-Guerrier */}
        <div
          className={`rounded-3xl p-5 border-2 space-y-4 ${
            solved
              ? 'bg-[#F0FFF4] border-[#2F855A]'
              : 'bg-white border-[#E6D5B8]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 110 140" className="w-14 h-16 shrink-0">
                <g transform="translate(-5, 0)">
                  <PetitGuerrierCharacter mood={solved ? 'happy' : 'calm'} />
                </g>
              </svg>
              <div>
                <h4 className="font-display font-bold text-lg text-[#2B2520]">
                  Petit-Guerrier
                </h4>
                <p className="text-sm font-bold text-[#DC2626] tabular-nums">
                  {leftBasket} {leftBasket <= 1 ? 'pomme' : 'pommes'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={removeLeft}
                disabled={leftBasket === 0 || solved}
                aria-label="Retirer une pomme à Petit-Guerrier"
                className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#D8C7AE] flex items-center justify-center disabled:opacity-35 cursor-pointer"
              >
                <Minus className="w-5 h-5 text-[#2B2520]" />
              </button>
              <button
                type="button"
                onClick={addLeft}
                disabled={remaining === 0 || solved}
                aria-label="Donner une pomme à Petit-Guerrier"
                className="w-11 h-11 rounded-xl bg-[#DC2626] text-white flex items-center justify-center disabled:opacity-35 cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="min-h-[54px] rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-2.5 flex flex-wrap items-center gap-2">
            {Array.from({ length: leftBasket }, (_, i) => (
              <svg key={i} viewBox="0 0 44 52" className="w-9 h-10">
                <g transform="translate(22, 32)">
                  <RedApple scale={0.75} />
                </g>
              </svg>
            ))}
          </div>
        </div>

        {/* Right Basket: Son ami */}
        <div
          className={`rounded-3xl p-5 border-2 space-y-4 ${
            solved
              ? 'bg-[#F0FFF4] border-[#2F855A]'
              : 'bg-white border-[#E6D5B8]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 110 140" className="w-14 h-16 shrink-0">
                <VillageFriend facing="left" tunicColor="#2563EB" />
              </svg>
              <div>
                <h4 className="font-display font-bold text-lg text-[#2B2520]">
                  Son ami
                </h4>
                <p className="text-sm font-bold text-[#DC2626] tabular-nums">
                  {rightBasket} {rightBasket <= 1 ? 'pomme' : 'pommes'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={removeRight}
                disabled={rightBasket === 0 || solved}
                aria-label="Retirer une pomme à son ami"
                className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#D8C7AE] flex items-center justify-center disabled:opacity-35 cursor-pointer"
              >
                <Minus className="w-5 h-5 text-[#2B2520]" />
              </button>
              <button
                type="button"
                onClick={addRight}
                disabled={remaining === 0 || solved}
                aria-label="Donner une pomme à son ami"
                className="w-11 h-11 rounded-xl bg-[#DC2626] text-white flex items-center justify-center disabled:opacity-35 cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="min-h-[54px] rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-2.5 flex flex-wrap items-center gap-2">
            {Array.from({ length: rightBasket }, (_, i) => (
              <svg key={i} viewBox="0 0 44 52" className="w-9 h-10">
                <g transform="translate(22, 32)">
                  <RedApple scale={0.75} />
                </g>
              </svg>
            ))}
          </div>
        </div>
      </div>

      {solved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-2xl p-4"
        >
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>
              Chacun a exactement {targetEach}{' '}
              {targetEach === 1 ? 'pomme' : 'pommes'} ! Quel beau partage !
            </span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {roundIdx + 1 < TOTAL_APPLES_PER_ROUND.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
