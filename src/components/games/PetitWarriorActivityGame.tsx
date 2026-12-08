import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import {
  BreadBasket,
  DruidessCharacter,
  FireflyDot,
  FluffyDog,
  HeartPebble,
  OldBardCharacter,
  PetitGuerrierCharacter,
  PicnicBasket,
  RainbowArc,
  RedApple,
  SongBird,
  SquirrelCharacter,
  VillageAdult,
  VillageDrum,
  VillageLantern,
  WarmScarf,
  WarmTeaCup,
  WoodenPlank,
  WoodenShield,
  YellowFlower,
} from '../illustrations/PetitWarriorAssets';

export type WarriorEmotionKind =
  | 'joie'
  | 'tristesse'
  | 'colere'
  | 'peur'
  | 'decu'
  | 'fier'
  | 'calme'
  | 'tendresse'
  | 'emerveille'
  | 'reconnaissant';

interface ActivityRound {
  id: number;
  prompt: string;
  scene: string;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const SCENARIOS: Record<WarriorEmotionKind, ActivityRound[]> = {
  joie: [
    {
      id: 1,
      prompt: 'Petit-Guerrier entend le tambour qui fait boum-boum près du grand feu. Que fait-il avec ses amis ?',
      scene: 'drum',
      options: [
        { id: 'dance', label: 'Danser une ronde joyeuse ensemble', correct: true },
        { id: 'hide', label: 'Se cacher tout seul loin du village', correct: false },
      ],
      success: 'Oui ! Danser une ronde partage la joie avec tout le village !',
    },
    {
      id: 2,
      prompt: 'Petit-Guerrier cueille une petite fleur jaune. À qui l’offre-t-il avec le sourire ?',
      scene: 'flower',
      options: [
        { id: 'throw', label: 'Il la jette par terre', correct: false },
        { id: 'druidess', label: 'Il l’offre gentiment à la druidesse', correct: true },
      ],
      success: 'Bravo ! Offrir une petite fleur jaune fait plaisir à la druidesse !',
    },
    {
      id: 3,
      prompt: 'Le grand panier de fruits est bien lourd pour la fête. Comment aide Petit-Guerrier ?',
      scene: 'basket',
      options: [
        { id: 'help', label: 'Il aide à porter le grand panier de fruits', correct: true },
        { id: 'eat', label: 'Il mange tout sans aider personne', correct: false },
      ],
      success: 'Super ! Aider à porter le panier rend la fête encore plus chaleureuse !',
    },
    {
      id: 4,
      prompt: 'Tous les villageois rient et applaudissent. Que partage Petit-Guerrier ?',
      scene: 'cheer',
      options: [
        { id: 'joy', label: 'Un moment joyeux et chaleureux avec ses amis', correct: true },
        { id: 'sulking', label: 'Une grosse bouderie dans un coin', correct: false },
      ],
      success: 'Génial ! La joie grandit quand on la partage avec ses amis !',
    },
  ],
  tristesse: [
    {
      id: 1,
      prompt: 'Le petit bouclier en bois a roulé dans les hautes herbes. Que peut faire Petit-Guerrier ?',
      scene: 'shield_lost',
      options: [
        { id: 'ask_bard', label: 'Demander de l’aide au vieux barde et à ses amis', correct: true },
        { id: 'never', label: 'Ne parler à personne et rester seul', correct: false },
      ],
      success: 'Oui ! Demander de l’aide quand on est triste aide à ne pas rester seul !',
    },
    {
      id: 2,
      prompt: 'Petit-Guerrier a une petite larme au coin de l’œil. Qui lui fait un câlin tout doux à l’ombre ?',
      scene: 'dog_hug',
      options: [
        { id: 'dog', label: 'Son petit chien tout doux', correct: true },
        { id: 'stone', label: 'Un caillou tout dur', correct: false },
      ],
      success: 'Bravo ! Un câlin à son petit chien tout doux réconforte le cœur !',
    },
    {
      id: 3,
      prompt: 'Pendant qu’on cherche son bouclier, que fait Petit-Guerrier à l’ombre pour s’apaiser ?',
      scene: 'breathe',
      options: [
        { id: 'calm', label: 'Il respire calmement à l’ombre', correct: true },
        { id: 'shout', label: 'Il crie très fort dans le village', correct: false },
      ],
      success: 'Exactement ! Respirer calmement aide à laisser passer la tristesse.',
    },
    {
      id: 4,
      prompt: 'Un ami retrouve le bouclier juste derrière un buisson ! Que comprend Petit-Guerrier ?',
      scene: 'found',
      options: [
        { id: 'passes', label: 'La tristesse passe et ses amis sont là pour lui', correct: true },
        { id: 'forever', label: 'On reste triste toute la vie', correct: false },
      ],
      success: 'Merveilleux ! La tristesse passe, et les amis sont toujours là pour aider !',
    },
  ],
  colere: [
    {
      id: 1,
      prompt: 'La grosse pomme rouge a glissé et roulé loin. Sa colère monte très fort. Que fait Petit-Guerrier avec ses pieds ?',
      scene: 'stomp',
      options: [
        { id: 'gentle_stomp', label: 'Il tape doucement du pied sur la terre sans faire mal', correct: true },
        { id: 'kick', label: 'Il donne des coups dans la caisse de son ami', correct: false },
      ],
      success: 'Bravo ! Taper doucement sur la terre libère l’énergie sans blesser personne !',
    },
    {
      id: 2,
      prompt: 'Pour faire baisser la colère qui chauffe ses joues, comment respire Petit-Guerrier ?',
      scene: 'wind',
      options: [
        { id: 'blow', label: 'Il souffle comme le vent', correct: true },
        { id: 'hold', label: 'Il serre encore plus les dents sans souffler', correct: false },
      ],
      success: 'Oui ! Souffler comme le vent fait s’envoler la colère comme un petit nuage !',
    },
    {
      id: 3,
      prompt: 'Comment Petit-Guerrier explique-t-il ce qu’il ressent ?',
      scene: 'words',
      options: [
        { id: 'say_words', label: 'Il dit avec des mots qu’il est fâché', correct: true },
        { id: 'push', label: 'Il pousse son camarade sans parler', correct: false },
      ],
      success: 'Super ! Dire avec des mots qu’on est fâché aide tout le monde à comprendre.',
    },
    {
      id: 4,
      prompt: 'Le petit nuage de colère s’est envolé. Que fait Petit-Guerrier avec la pomme ?',
      scene: 'share_apple',
      options: [
        { id: 'share', label: 'Il la ramasse calmement et la partage en deux avec un ami', correct: true },
        { id: 'throw_far', label: 'Il la lance encore plus loin', correct: false },
      ],
      success: 'Génial ! Une fois calmé, partager une pomme en deux fait plaisir à deux amis !',
    },
  ],
  peur: [
    {
      id: 1,
      prompt: 'Le vent fait un bruit étrange près du bord de la forêt. Petit-Guerrier a le ventre serré. Qui vient rassurer Petit-Guerrier ?',
      scene: 'hold_hand',
      options: [
        { id: 'adult', label: 'Il tient la main d’un adulte rassurant du village', correct: true },
        { id: 'run_alone', label: 'Il court seul dans le noir sans rien dire', correct: false },
      ],
      success: 'Oui ! Tenir la main d’un adulte rassurant donne du courage pour regarder !',
    },
    {
      id: 2,
      prompt: 'Ensemble, ils regardent de plus près ce qui a fait du bruit. Qui était caché dans les feuilles ?',
      scene: 'squirrel',
      options: [
        { id: 'squirrel', label: 'Un petit écureuil pressé !', correct: true },
        { id: 'dragon', label: 'Un immense dragon géant', correct: false },
      ],
      success: 'Eh oui ! Ce n’était qu’un tout petit écureuil pressé !',
    },
    {
      id: 3,
      prompt: 'L’écureuil s’enfuit en agitant sa queue touffue. Que revient-il sur la place du village ?',
      scene: 'sun',
      options: [
        { id: 'sunshine', label: 'Le soleil et le calme reviennent sur la place', correct: true },
        { id: 'storm', label: 'Une tempête de grêle', correct: false },
      ],
      success: 'Bravo ! Quand la peur s’en va, le soleil brille de nouveau sur la place !',
    },
    {
      id: 4,
      prompt: 'Qu’est-ce qui aide vraiment à surmonter sa peur ?',
      scene: 'safe',
      options: [
        { id: 'both', label: 'Demander de l’aide ou regarder de plus près', correct: true },
        { id: 'secret', label: 'Garder sa peur tout seul sans jamais demander', correct: false },
      ],
      success: 'Exactement ! Demander de l’aide ou regarder de plus près aide à se sentir en sécurité !',
    },
  ],
  decu: [
    {
      id: 1,
      prompt: 'La pluie tombe tout à coup et empêche le pique-nique dans le pré. Que fait Petit-Guerrier en premier ?',
      scene: 'picnic_rain',
      options: [
        { id: 'words', label: 'Il dit à la druidesse qu’il est déçu à cause de la pluie', correct: true },
        { id: 'break', label: 'Il casse son panier en bois', correct: false },
      ],
      success: 'Bravo ! On a toujours le droit de dire avec des mots qu’on est déçu !',
    },
    {
      id: 2,
      prompt: 'Un ami arrive avec une petite lanterne dorée. Quelle bonne idée propose-t-il ?',
      scene: 'lantern',
      options: [
        { id: 'fort', label: 'Faire un pique-nique cabane à l’abri sous des couvertures', correct: true },
        { id: 'mud', label: 'Manger les gâteaux sous la pluie glacée', correct: false },
      ],
      success: 'Super ! Une cabane de couvertures bien au sec, c’est un super plan B !',
    },
    {
      id: 3,
      prompt: 'Dans la cabane éclairée, que fait Petit-Guerrier avec ses petits gâteaux ?',
      scene: 'picnic_rain',
      options: [
        { id: 'share', label: 'Il les partage avec ses amis et retrouve le sourire', correct: true },
        { id: 'hide', label: 'Il garde tout le panier caché', correct: false },
      ],
      success: 'Génial ! Partager sous la cabane rend l’après-midi joyeux et rigolo !',
    },
  ],
  fier: [
    {
      id: 1,
      prompt: 'Une planche en bois glisse sur la rive et tombe dans l’herbe. Que fait Petit-Guerrier ?',
      scene: 'bridge',
      options: [
        { id: 'retry', label: 'Il respire un coup et réessaye avec patience', correct: true },
        { id: 'quit', label: 'Il abandonne tout de suite', correct: false },
      ],
      success: 'Bravo ! Persévérer même quand c’est difficile rend très fier !',
    },
    {
      id: 2,
      prompt: 'Le petit pont est enfin bien solide au-dessus du ruisseau ! Comment agit Petit-Guerrier avec ses amis ?',
      scene: 'bridge',
      options: [
        { id: 'help_cross', label: 'Il leur tend la main pour les aider à traverser', correct: true },
        { id: 'tease', label: 'Il se moque de ceux qui n’ont pas essayé', correct: false },
      ],
      success: 'Oui ! Être fier de soi donne envie d’aider aussi les autres !',
    },
    {
      id: 3,
      prompt: 'Qu’est-ce que la vraie fierté ?',
      scene: 'bridge',
      options: [
        { id: 'effort', label: 'Être content d’avoir essayé, persévéré et réussi', correct: true },
        { id: 'brag', label: 'Dire qu’on est meilleur que tout le monde', correct: false },
      ],
      success: 'Exactement ! On savoure chaque bel effort accompli !',
    },
  ],
  calme: [
    {
      id: 1,
      prompt: 'La place du village est très bruyante et fatigante. Où va Petit-Guerrier pour retrouver son calme ?',
      scene: 'river_bird',
      options: [
        { id: 'river', label: 'Sur la mousse douce près de la rivière tranquille', correct: true },
        { id: 'drum_loud', label: 'Au milieu des tambours les plus forts', correct: false },
      ],
      success: 'Oui ! Un coin calme près de l’eau aide à reposer la tête.',
    },
    {
      id: 2,
      prompt: 'Assis sur la mousse verte, comment respire Petit-Guerrier ?',
      scene: 'river_bird',
      options: [
        { id: 'slow', label: 'Il inspire doucement et souffle comme une brise légère', correct: true },
        { id: 'fast', label: 'Il court en rond le plus vite possible', correct: false },
      ],
      success: 'Bravo ! Respirer lentement apaise tout le corps !',
    },
    {
      id: 3,
      prompt: 'Que remarque-t-il quand le silence revient autour de lui ?',
      scene: 'river_bird',
      options: [
        { id: 'nature', label: 'Les nuages, le chant de l’oiseau et son petit chien qui dort', correct: true },
        { id: 'nothing', label: 'Rien du tout, il reste énervé', correct: false },
      ],
      success: 'Merveilleux ! Dans le calme, on entend mille jolies choses douces !',
    },
  ],
  tendresse: [
    {
      id: 1,
      prompt: 'Le petit chien bâille dans son panier. Comment Petit-Guerrier lui montre-t-il sa tendresse ?',
      scene: 'puppy',
      options: [
        { id: 'pet', label: 'Il lui fait une caresse toute douce du bout des doigts', correct: true },
        { id: 'shout', label: 'Il lui crie dessus pour le réveiller', correct: false },
      ],
      success: 'Oui ! Une caresse toute douce montre beaucoup de tendresse !',
    },
    {
      id: 2,
      prompt: 'Le vieux barde a froid aux mains le soir. Quel geste plein d’attention fait Petit-Guerrier ?',
      scene: 'scarf',
      options: [
        { id: 'scarf', label: 'Il lui apporte une écharpe en laine toute chaude', correct: true },
        { id: 'ignore', label: 'Il ferme la porte et l’oublie', correct: false },
      ],
      success: 'Bravo ! Offrir une écharpe chaude réchauffe aussi le cœur !',
    },
    {
      id: 3,
      prompt: 'Comment la druidesse remercie-t-elle ses amis ?',
      scene: 'tea',
      options: [
        { id: 'tea', label: 'Elle prépare de la bonne tisane chaude au miel', correct: true },
        { id: 'cold', label: 'Elle reste froide dans son coin', correct: false },
      ],
      success: 'Délicieux ! Prendre soin les uns des autres rend le cœur tout doux !',
    },
  ],
  emerveille: [
    {
      id: 1,
      prompt: 'Juste après la pluie, qu’apparaît-il tout en haut du ciel qui ouvre grand les yeux de Petit-Guerrier ?',
      scene: 'rainbow',
      options: [
        { id: 'rainbow', label: 'Un immense arc-en-ciel plein de couleurs', correct: true },
        { id: 'trash', label: 'Un tas de poussière grise', correct: false },
      ],
      success: 'Oh oui ! Un magnifique arc-en-ciel coloré après l’averse !',
    },
    {
      id: 2,
      prompt: 'Sur une feuille verte, quel minuscule trésor découvre-t-il de près ?',
      scene: 'rainbow',
      options: [
        { id: 'ladybug', label: 'Une petite coccinelle rouge à points noirs', correct: true },
        { id: 'hammer', label: 'Un marteau cassé', correct: false },
      ],
      success: 'Bravo ! Regarder de près permet de voir plein de merveilles !',
    },
    {
      id: 3,
      prompt: 'Quand la nuit douce arrive dans le pré, qui se met à danser dans les airs ?',
      scene: 'fireflies',
      options: [
        { id: 'fireflies', label: 'Des petites lucioles dorées qui scintillent', correct: true },
        { id: 'rocks', label: 'Des gros rochers qui ronflent', correct: false },
      ],
      success: 'Magique ! Les lucioles dorées illuminent toute la nuit !',
    },
  ],
  reconnaissant: [
    {
      id: 1,
      prompt: 'Ses amis ont partagé du pain chaud, de la musique et de l’eau fraîche. Que veut faire Petit-Guerrier ?',
      scene: 'pebbles',
      options: [
        { id: 'thanks', label: 'Leur dire un grand merci avec un cadeau du cœur', correct: true },
        { id: 'forget', label: 'Tout oublier aussitôt', correct: false },
      ],
      success: 'Oui ! Dire merci montre combien on apprécie l’aide des autres !',
    },
    {
      id: 2,
      prompt: 'Que prépare Petit-Guerrier près du ruisseau pour remercier ses amis ?',
      scene: 'pebbles',
      options: [
        { id: 'pebbles', label: 'De jolis cailloux lisses avec des cœurs peints', correct: true },
        { id: 'mud', label: 'Une boîte de boue toute mouillée', correct: false },
      ],
      success: 'Quelle belle attention ! Des cailloux-cœurs fabriqués avec amour !',
    },
    {
      id: 3,
      prompt: 'Comment réagissent ses amis quand il leur offre chaque caillou en disant « Merci » ?',
      scene: 'bread',
      options: [
        { id: 'touched', label: 'Ils sont très touchés et sourient tous ensemble', correct: true },
        { id: 'frown', label: 'Ils froncent les sourcils', correct: false },
      ],
      success: 'Génial ! La gratitude met de la chaleur dans le cœur de tout le village !',
    },
  ],
};

const THEME_META: Record<WarriorEmotionKind, { color: string; bg: string; border: string; titleColor: string; winText: string }> = {
  joie: {
    color: '#D97706',
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    titleColor: 'text-[#92400E]',
    winText: 'Bravo ! Tu sais partager la joie avec tout le village !',
  },
  tristesse: {
    color: '#2563EB',
    bg: 'bg-[#EFF6FF]',
    border: 'border-[#BFDBFE]',
    titleColor: 'text-[#1E40AF]',
    winText: 'Bravo ! Tu sais demander du réconfort quand la tristesse arrive !',
  },
  colere: {
    color: '#DC2626',
    bg: 'bg-[#FEF2F2]',
    border: 'border-[#FECACA]',
    titleColor: 'text-[#991B1B]',
    winText: 'Bravo ! Tu sais souffler comme le vent pour apaiser ta colère !',
  },
  peur: {
    color: '#0F766E',
    bg: 'bg-[#F0FDFA]',
    border: 'border-[#99F6E4]',
    titleColor: 'text-[#115E59]',
    winText: 'Bravo ! Tu sais demander de l’aide et regarder de plus près pour surmonter ta peur !',
  },
  decu: {
    color: '#475569',
    bg: 'bg-[#F8FAFC]',
    border: 'border-[#CBD5E1]',
    titleColor: 'text-[#334155]',
    winText: 'Bravo ! Même quand il pleut sur un plan, tu sais inventer un joli plan B !',
  },
  fier: {
    color: '#B45309',
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    titleColor: 'text-[#78350F]',
    winText: 'Bravo ! Tu es fier de tes efforts et tu aides les autres à traverser !',
  },
  calme: {
    color: '#0284C7',
    bg: 'bg-[#F0F9FF]',
    border: 'border-[#BAE6FD]',
    titleColor: 'text-[#075985]',
    winText: 'Bravo ! Tu sais trouver le calme près de la rivière tranquille !',
  },
  tendresse: {
    color: '#DB2777',
    bg: 'bg-[#FDF2F8]',
    border: 'border-[#FBCFE8]',
    titleColor: 'text-[#9D174D]',
    winText: 'Bravo ! Tes gestes doux mettent plein de tendresse au village !',
  },
  emerveille: {
    color: '#7C3AED',
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD6FE]',
    titleColor: 'text-[#5B21B6]',
    winText: 'Bravo ! Tu sais ouvrir grand tes yeux curieux devant les merveilles !',
  },
  reconnaissant: {
    color: '#15803D',
    bg: 'bg-[#F0FDF4]',
    border: 'border-[#BBF7D0]',
    titleColor: 'text-[#166534]',
    winText: 'Bravo ! Dire merci avec le cœur rend tout le monde heureux !',
  },
};

export function PetitWarriorActivityGame({ emotion }: { emotion: WarriorEmotionKind }) {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const rounds = SCENARIOS[emotion];
  const current = rounds[idx];
  const meta = THEME_META[emotion];

  const handlePick = (optId: string, correct: boolean) => {
    if (solved) return;
    if (correct) {
      setSolved(true);
    } else {
      setShakeId(optId);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const next = () => {
    if (idx + 1 < rounds.length) {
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
      <div className={`${meta.bg} border-2 ${meta.border} rounded-3xl p-8 text-center space-y-5`}>
        <div
          className="w-16 h-16 rounded-2xl text-white flex items-center justify-center mx-auto"
          style={{ backgroundColor: meta.color }}
        >
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className={`text-2xl sm:text-3xl font-display font-bold ${meta.titleColor}`}>
          {meta.winText}
        </h3>
        <button
          type="button"
          onClick={restart}
          style={{ backgroundColor: meta.color }}
          className="min-h-[52px] px-7 py-3 rounded-2xl text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:opacity-95 active:scale-95 transition-transform cursor-pointer"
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
            Étape {idx + 1} sur {rounds.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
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

      {/* Illustrated Scene Card */}
      <div className={`w-full rounded-3xl ${meta.bg} border-2 ${meta.border} p-4 overflow-hidden`}>
        <svg viewBox="0 0 560 200" className="w-full max-w-xl h-auto mx-auto block">
          <rect x="24" y="152" width="512" height="32" rx="14" fill="#BCE5BA" />
          <g transform="translate(105, 16)">
            <PetitGuerrierCharacter
              mood={
                emotion === 'tristesse' || emotion === 'decu'
                  ? solved
                    ? 'happy'
                    : 'sad'
                  : emotion === 'colere'
                    ? solved
                      ? 'calm'
                      : 'angry'
                    : emotion === 'peur'
                      ? solved
                        ? 'safe'
                        : 'scared'
                      : emotion === 'calme'
                        ? 'calm'
                        : 'happy'
              }
            />
          </g>

          {emotion === 'joie' && (
            <g>
              {current.scene === 'flower' ? (
                <g transform="translate(335, 10)">
                  <DruidessCharacter facing="left" />
                  <g transform="translate(-32, 85) scale(0.9)">
                    <YellowFlower />
                  </g>
                </g>
              ) : (
                <g transform="translate(360, 118)">
                  <VillageDrum scale={1.05} />
                </g>
              )}
            </g>
          )}

          {emotion === 'tristesse' && (
            <g>
              {current.scene === 'dog_hug' ? (
                <g transform="translate(320, 96)">
                  <FluffyDog facing="left" />
                </g>
              ) : current.scene === 'ask_bard' || current.scene === 'shield_lost' ? (
                <g transform="translate(345, 12)">
                  <OldBardCharacter facing="left" />
                </g>
              ) : (
                <g transform="translate(375, 118)">
                  <WoodenShield scale={1.1} />
                </g>
              )}
            </g>
          )}

          {emotion === 'colere' && (
            <g transform="translate(370, 122)">
              <RedApple scale={1.35} halved={solved && current.scene === 'share_apple'} />
            </g>
          )}

          {emotion === 'peur' && (
            <g>
              {current.scene === 'hold_hand' ? (
                <g transform="translate(345, 2)">
                  <VillageAdult facing="left" />
                </g>
              ) : (
                <g transform="translate(365, 96)">
                  <SquirrelCharacter facing="left" />
                </g>
              )}
            </g>
          )}

          {emotion === 'decu' && (
            <g>
              {current.scene === 'lantern' ? (
                <g transform="translate(375, 106)">
                  <VillageLantern lit scale={1.25} />
                </g>
              ) : (
                <g transform="translate(375, 126)">
                  <PicnicBasket scale={1.15} />
                </g>
              )}
            </g>
          )}

          {emotion === 'fier' && (
            <g transform="translate(305, 134)">
              <WoodenPlank width={160} />
            </g>
          )}

          {emotion === 'calme' && (
            <g transform="translate(375, 92)">
              <SongBird scale={1.4} />
            </g>
          )}

          {emotion === 'tendresse' && (
            <g>
              {current.scene === 'scarf' ? (
                <g transform="translate(375, 112)">
                  <WarmScarf />
                </g>
              ) : current.scene === 'tea' ? (
                <g transform="translate(375, 122)">
                  <WarmTeaCup steaming scale={1.3} />
                </g>
              ) : (
                <g transform="translate(330, 96)">
                  <FluffyDog facing="left" />
                </g>
              )}
            </g>
          )}

          {emotion === 'emerveille' && (
            <g>
              {current.scene === 'fireflies' ? (
                <g transform="translate(375, 102)">
                  <FireflyDot scale={1.8} />
                </g>
              ) : (
                <g transform="translate(185, -35) scale(0.55)">
                  <RainbowArc />
                </g>
              )}
            </g>
          )}

          {emotion === 'reconnaissant' && (
            <g>
              {current.scene === 'bread' ? (
                <g transform="translate(375, 124)">
                  <BreadBasket scale={1.25} />
                </g>
              ) : (
                <g transform="translate(375, 126)">
                  <HeartPebble painted heartColor="#DC2626" scale={1.5} />
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {current.options.map((opt) => {
          const isShaking = shakeId === opt.id;
          const isChosen = solved && opt.correct;
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => handlePick(opt.id, opt.correct)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.97 } : undefined}
              className={`min-h-[82px] rounded-2xl p-5 border-2 font-display font-bold text-lg text-center transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#B45309] text-[#2B2520]'
              }`}
            >
              {opt.label}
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
          <div className="flex items-center gap-3 text-[#236644] font-semibold">
            <Check className="w-6 h-6 shrink-0" />
            <span>{current.success}</span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {idx + 1 < rounds.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
