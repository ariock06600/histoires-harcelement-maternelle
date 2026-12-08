import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, CloudRain, Home, RotateCcw, Sun } from 'lucide-react';

interface SortItem {
  id: string;
  label: string;
  category: 'fort' | 'rain';
}

const ITEMS: SortItem[] = [
  { id: 'lantern', label: 'Lanterne dorée', category: 'fort' },
  { id: 'blanket', label: 'Couverture douce', category: 'fort' },
  { id: 'puddle', label: 'Flaque de boue', category: 'rain' },
  { id: 'cakes', label: 'Panier de gâteaux', category: 'fort' },
  { id: 'raincloud', label: 'Gros nuage de pluie', category: 'rain' },
  { id: 'cloth', label: 'Nappe à carreaux bien sèche', category: 'fort' },
];

export function WarriorIndoorSortGame() {
  const [placed, setPlaced] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);

  const fortTargets = ITEMS.filter((i) => i.category === 'fort');
  const finished = fortTargets.every((i) => placed.includes(i.id));

  const pickItem = (item: SortItem) => {
    if (placed.includes(item.id) || finished) return;
    if (item.category === 'fort') {
      setPlaced((prev) => [...prev, item.id]);
    } else {
      setShakeId(item.id);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const restart = () => {
    setPlaced([]);
  };

  if (finished) {
    return (
      <div className="bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#475569] text-white flex items-center justify-center mx-auto">
          <Home className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#334155]">
          Bravo ! La cabane pique-nique est toute prête et bien au sec !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#475569] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#334155] active:scale-95 transition-transform cursor-pointer"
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
            Plan B bien au sec · {placed.length} sur {fortTargets.length} trouvés
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Touche uniquement les 4 objets pour réussir le pique-nique dans la cabane !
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ITEMS.map((item) => {
          const isCollected = placed.includes(item.id);
          const isShaking = shakeId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => pickItem(item)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!isCollected ? { scale: 0.96 } : undefined}
              className={`min-h-[104px] rounded-2xl p-4 border-2 flex flex-col items-center justify-center gap-2 font-display font-bold text-lg transition-colors cursor-pointer ${
                isCollected
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : isShaking
                    ? 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
                    : 'bg-white border-[#E6D5B8] hover:border-[#475569] text-[#2B2520]'
              }`}
            >
              {isCollected ? (
                <Check className="w-7 h-7 text-[#2F855A]" />
              ) : item.category === 'rain' ? (
                <CloudRain className="w-7 h-7 text-[#64748B]" />
              ) : (
                <Sun className="w-7 h-7 text-[#D97706]" />
              )}
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
