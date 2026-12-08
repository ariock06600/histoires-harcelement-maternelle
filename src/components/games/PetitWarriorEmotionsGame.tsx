import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import {
  PetitGuerrierCharacter,
  PetitGuerrierMood,
} from '../illustrations/PetitWarriorAssets';
import { WarriorEmotionKind } from './PetitWarriorActivityGame';

interface WarriorEmotionQuestion {
  id: number;
  prompt: string;
  mood: PetitGuerrierMood;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS_BY_EMOTION: Record<WarriorEmotionKind, WarriorEmotionQuestion[]> = {
  joie: [
    {
      id: 1,
      prompt: 'Petit-Guerrier sautille près du feu avec les bras levés. Quelle émotion ressent-il ?',
      mood: 'jumping',
      options: [
        { id: 'joy', label: 'Une grande joie', correct: true },
        { id: 'fear', label: 'De la peur', correct: false },
      ],
      success: 'Oui ! Sautiller et sourire, c’est la joie qui pétille !',
    },
    {
      id: 2,
      prompt: 'Quand il danse la ronde avec ses amis, comment se sent le cœur de Petit-Guerrier ?',
      mood: 'happy',
      options: [
        { id: 'heavy', label: 'Tout lourd et gris', correct: false },
        { id: 'light', label: 'Tout léger et chaleureux', correct: true },
      ],
      success: 'Bravo ! En joie, on a le cœur tout léger et bien au chaud !',
    },
    {
      id: 3,
      prompt: 'Tous les villageois rient et applaudissent. Quelle ambiance règne sur la place ?',
      mood: 'happy',
      options: [
        { id: 'warm', label: 'Joyeuse et chaleureuse', correct: true },
        { id: 'angry', label: 'Fâchée et bruyante', correct: false },
      ],
      success: 'Exactement ! Les rires et les applaudissements rendent la fête joyeuse !',
    },
    {
      id: 4,
      prompt: 'Que peut-on faire quand on ressent de la joie comme Petit-Guerrier ?',
      mood: 'jumping',
      options: [
        { id: 'share', label: 'La partager avec ses amis', correct: true },
        { id: 'cry', label: 'Bouder tout seul', correct: false },
      ],
      success: 'Super ! La joie est encore plus belle quand on la partage !',
    },
  ],
  tristesse: [
    {
      id: 1,
      prompt: 'Petit-Guerrier s’assoit sur une pierre, les épaules baissées, avec une petite larme. Que ressent-il ?',
      mood: 'crying',
      options: [
        { id: 'sad', label: 'De la tristesse', correct: true },
        { id: 'joy', label: 'Une grande joie', correct: false },
      ],
      success: 'Oui ! Les épaules baissées et la petite larme montrent sa tristesse.',
    },
    {
      id: 2,
      prompt: 'Il fait un câlin à son petit chien tout doux et respire calmement à l’ombre. Comment se sent-il ?',
      mood: 'calm',
      options: [
        { id: 'comforted', label: 'Un peu plus apaisé et réconforté', correct: true },
        { id: 'furious', label: 'Très en colère', correct: false },
      ],
      success: 'Bravo ! Un câlin tout doux aide beaucoup quand on a de la peine.',
    },
    {
      id: 3,
      prompt: 'Quand son ami retrouve le bouclier, Petit-Guerrier relève la tête. Quel visage a-t-il ?',
      mood: 'happy',
      options: [
        { id: 'smile', label: 'Un doux sourire', correct: true },
        { id: 'frown', label: 'Les sourcils tout froncés', correct: false },
      ],
      success: 'Oui ! Il relève la tête avec un doux sourire !',
    },
    {
      id: 4,
      prompt: 'Que sait maintenant Petit-Guerrier au sujet de la tristesse ?',
      mood: 'calm',
      options: [
        { id: 'passes', label: 'Elle passe et les amis sont là pour lui', correct: true },
        { id: 'never', label: 'Elle ne partira jamais', correct: false },
      ],
      success: 'Exactement ! La tristesse passe, surtout quand on est bien entouré !',
    },
  ],
  colere: [
    {
      id: 1,
      prompt: 'Ses sourcils se froncent, ses poings se serrent et sa joue devient toute rouge. Quelle émotion monte ?',
      mood: 'angry',
      options: [
        { id: 'anger', label: 'La colère', correct: true },
        { id: 'sleepy', label: 'L’envie de dormir', correct: false },
      ],
      success: 'Oui ! Sourcils froncés, poings serrés et joue rouge : c’est la colère !',
    },
    {
      id: 2,
      prompt: 'Petit-Guerrier souffle comme le vent et dit avec des mots qu’il est fâché. Que fait sa colère ?',
      mood: 'calm',
      options: [
        { id: 'cloud', label: 'Elle s’envole comme un petit nuage', correct: true },
        { id: 'bigger', label: 'Elle grossit encore plus', correct: false },
      ],
      success: 'Bravo ! Souffler et mettre des mots fait s’envoler la colère comme un nuage !',
    },
    {
      id: 3,
      prompt: 'Une fois que le nuage est parti, comment Petit-Guerrier ramasse-t-il la pomme ?',
      mood: 'calm',
      options: [
        { id: 'calmly', label: 'Calmement', correct: true },
        { id: 'crushing', label: 'En l’écrasant par terre', correct: false },
      ],
      success: 'Oui ! Une fois le calme revenu, il ramasse la pomme tout doucement !',
    },
    {
      id: 4,
      prompt: 'Comment se sentent Petit-Guerrier et son ami en partageant la pomme en deux ?',
      mood: 'happy',
      options: [
        { id: 'happy_together', label: 'Apaisés et contents ensemble', correct: true },
        { id: 'mad', label: 'Toujours fâchés', correct: false },
      ],
      success: 'Super ! La colère est passée et laisse place au partage !',
    },
  ],
  peur: [
    {
      id: 1,
      prompt: 'Petit-Guerrier a les yeux grands ouverts et le ventre un peu serré à cause du bruit étrange. Que ressent-il ?',
      mood: 'scared',
      options: [
        { id: 'fear', label: 'Il a peur', correct: true },
        { id: 'joy', label: 'Il est mort de rire', correct: false },
      ],
      success: 'Oui ! Les yeux grands ouverts et le ventre serré sont les signes de la peur.',
    },
    {
      id: 2,
      prompt: 'Quand il tient la main d’un adulte rassurant du village, que ressent-il ?',
      mood: 'safe',
      options: [
        { id: 'supported', label: 'Du soutien pour regarder de plus près', correct: true },
        { id: 'alone', label: 'Encore plus abandonné', correct: false },
      ],
      success: 'Bravo ! Tenir la main d’un adulte aide à se sentir soutenu et courageux !',
    },
    {
      id: 3,
      prompt: 'Quand il découvre que ce n’était qu’un petit écureuil pressé, que devient sa peur ?',
      mood: 'happy',
      options: [
        { id: 'gone', label: 'Elle disparaît !', correct: true },
        { id: 'double', label: 'Elle devient deux fois plus grande', correct: false },
      ],
      success: 'Exactement ! Voir ce qui a fait du bruit fait souvent disparaître la peur !',
    },
    {
      id: 4,
      prompt: 'Comment se sent Petit-Guerrier à la fin sous le soleil ?',
      mood: 'safe',
      options: [
        { id: 'safe', label: 'En sécurité et fier de son courage', correct: true },
        { id: 'terrified', label: 'Toujours caché derrière un arbre', correct: false },
      ],
      success: 'Génial ! Demander de l’aide aide à se sentir en sécurité !',
    },
  ],
  decu: [
    {
      id: 1,
      prompt: 'Petit-Guerrier regarde les gouttes de pluie par la porte avec un gros soupir. Que ressent-il ?',
      mood: 'sad',
      options: [
        { id: 'disappointed', label: 'De la déception', correct: true },
        { id: 'excited', label: 'Une grande excitation', correct: false },
      ],
      success: 'Oui ! Quand un joli projet tombe à l’eau, on ressent de la déception.',
    },
    {
      id: 2,
      prompt: 'Quand la druidesse s’assoit et l’écoute avec douceur, comment se sent Petit-Guerrier ?',
      mood: 'calm',
      options: [
        { id: 'understood', label: 'Compris et moins seul', correct: true },
        { id: 'ignored', label: 'Tout oublié', correct: false },
      ],
      success: 'Bravo ! Être écouté quand on est déçu aide beaucoup le cœur !',
    },
    {
      id: 3,
      prompt: 'Une fois dans la cabane avec les lanternes et les gâteaux, que devient la déception ?',
      mood: 'happy',
      options: [
        { id: 'passes', label: 'Elle laisse place à la joie du plan B', correct: true },
        { id: 'stays', label: 'Elle reste bloquée pour toujours', correct: false },
      ],
      success: 'Super ! Une nouvelle idée transforme la pluie en chouette souvenir !',
    },
  ],
  fier: [
    {
      id: 1,
      prompt: 'Petit-Guerrier se tient bien droit après avoir calé toutes les planches du pont. Que ressent-il ?',
      mood: 'happy',
      options: [
        { id: 'proud', label: 'Une belle fierté', correct: true },
        { id: 'scared', label: 'Une grosse peur', correct: false },
      ],
      success: 'Oui ! Se sentir fier réchauffe la poitrine après un bel effort !',
    },
    {
      id: 2,
      prompt: 'Avant de réussir le pont, une planche avait glissé dans l’herbe. Pourquoi est-il si fier maintenant ?',
      mood: 'jumping',
      options: [
        { id: 'persevered', label: 'Parce qu’il a persévéré sans abandonner', correct: true },
        { id: 'magic', label: 'Parce que le pont s’est fait tout seul', correct: false },
      ],
      success: 'Exactement ! La persévérance rend la réussite encore plus belle !',
    },
    {
      id: 3,
      prompt: 'Comment montre-t-il une fierté gentille avec ses amis ?',
      mood: 'happy',
      options: [
        { id: 'helps', label: 'Il leur tend la main pour traverser', correct: true },
        { id: 'boasts', label: 'Il refuse de les laisser passer', correct: false },
      ],
      success: 'Bravo ! La belle fierté se partage avec générosité !',
    },
  ],
  calme: [
    {
      id: 1,
      prompt: 'Assis sur la mousse au bord de la rivière, les yeux fermés, que ressent Petit-Guerrier ?',
      mood: 'calm',
      options: [
        { id: 'calm', label: 'Un grand calme intérieur', correct: true },
        { id: 'angry', label: 'De la colère', correct: false },
      ],
      success: 'Oui ! Ses épaules relâchées et son souffle lent montrent son calme !',
    },
    {
      id: 2,
      prompt: 'Comment bat son cœur quand il respire comme une brise légère ?',
      mood: 'safe',
      options: [
        { id: 'steady', label: 'Doucement et régulièrement', correct: true },
        { id: 'racing', label: 'À toute vitesse comme un cheval', correct: false },
      ],
      success: 'Bravo ! Prendre un moment calme apaise tout le corps.',
    },
    {
      id: 3,
      prompt: 'À quoi sert ce moment tranquille près de l’eau ?',
      mood: 'happy',
      options: [
        { id: 'recharge', label: 'À se reposer et retrouver plein d’énergie douce', correct: true },
        { id: 'bore', label: 'À rester fatigué toute la journée', correct: false },
      ],
      success: 'Super ! Quelques minutes de calme rechargent notre corps !',
    },
  ],
  tendresse: [
    {
      id: 1,
      prompt: 'Petit-Guerrier caresse son petit chien et enveloppe le vieux barde d’une écharpe. Quelle émotion éprouve-t-il ?',
      mood: 'happy',
      options: [
        { id: 'tenderness', label: 'De la tendresse', correct: true },
        { id: 'anger', label: 'De la dispute', correct: false },
      ],
      success: 'Oui ! Prendre soin de ceux qu’on aime avec douceur, c’est la tendresse !',
    },
    {
      id: 2,
      prompt: 'Comment se sent le cœur quand tout le monde partage un grand câlin ?',
      mood: 'safe',
      options: [
        { id: 'warm', label: 'Tout chaud et rempli d’amour', correct: true },
        { id: 'icy', label: 'Tout glacé comme la neige', correct: false },
      ],
      success: 'Bravo ! Les câlins et les attentions réchauffent le cœur !',
    },
    {
      id: 3,
      prompt: 'Que veut dire un petit geste plein de tendresse ?',
      mood: 'happy',
      options: [
        { id: 'care', label: '« Je tiens à toi »', correct: true },
        { id: 'ignore', label: '« Laisse-moi tranquille »', correct: false },
      ],
      success: 'Merveilleux ! Chaque geste doux dit « je tiens à toi » !',
    },
  ],
  emerveille: [
    {
      id: 1,
      prompt: 'En regardant l’arc-en-ciel et les lucioles dorées, Petit-Guerrier ouvre grand la bouche. Quelle émotion ressent-il ?',
      mood: 'jumping',
      options: [
        { id: 'wonder', label: 'De l’émerveillement', correct: true },
        { id: 'boredom', label: 'De l’ennui', correct: false },
      ],
      success: 'Oui ! Ouvrir grand ses yeux devant la beauté du monde, c’est l’émerveillement !',
    },
    {
      id: 2,
      prompt: 'Comment brille une simple goutte d’eau sur l’herbe aux yeux curieux de Petit-Guerrier ?',
      mood: 'happy',
      options: [
        { id: 'diamond', label: 'Comme un petit diamant au soleil', correct: true },
        { id: 'mud', label: 'Comme un caillou gris', correct: false },
      ],
      success: 'Bravo ! Les petits détails de la nature sont des trésors !',
    },
    {
      id: 3,
      prompt: 'Que garde Petit-Guerrier pour remarquer toutes ces belles choses ?',
      mood: 'happy',
      options: [
        { id: 'curious', label: 'Un cœur curieux et joyeux', correct: true },
        { id: 'closed', label: 'Les yeux fermés tout le temps', correct: false },
      ],
      success: 'Exactement ! La curiosité permet de s’émerveiller chaque jour !',
    },
  ],
  reconnaissant: [
    {
      id: 1,
      prompt: 'Petit-Guerrier repense au pain chaud, à la musique et à l’eau fraîche reçus. Que ressent-il ?',
      mood: 'happy',
      options: [
        { id: 'grateful', label: 'De la gratitude (être reconnaissant)', correct: true },
        { id: 'grumpy', label: 'De la mauvaise humeur', correct: false },
      ],
      success: 'Oui ! Remarquer tout ce qu’on reçoit de gentil rend reconnaissant !',
    },
    {
      id: 2,
      prompt: 'Pourquoi dessine-t-il des cœurs sur quatre beaux cailloux ?',
      mood: 'calm',
      options: [
        { id: 'say_thanks', label: 'Pour dire un beau merci à ceux qui l’ont aidé', correct: true },
        { id: 'throw', label: 'Pour les jeter dans la rivière', correct: false },
      ],
      success: 'Bravo ! Un petit merci du cœur fait toujours très plaisir !',
    },
    {
      id: 3,
      prompt: 'Quelle magie apporte le mot « Merci » au village ?',
      mood: 'jumping',
      options: [
        { id: 'happiness', label: 'Tout le monde se sent aimé et joyeux', correct: true },
        { id: 'sadness', label: 'Tout le monde devient triste', correct: false },
      ],
      success: 'Génial ! La gratitude unit tous les amis du village !',
    },
  ],
};

const COLOR_MAP: Record<WarriorEmotionKind, { main: string; light: string; border: string; text: string }> = {
  joie: { main: '#D97706', light: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', text: 'text-[#92400E]' },
  tristesse: { main: '#2563EB', light: 'bg-[#EFF6FF]', border: 'border-[#BFDBFE]', text: 'text-[#1E40AF]' },
  colere: { main: '#DC2626', light: 'bg-[#FEF2F2]', border: 'border-[#FECACA]', text: 'text-[#991B1B]' },
  peur: { main: '#0F766E', light: 'bg-[#F0FDFA]', border: 'border-[#99F6E4]', text: 'text-[#115E59]' },
  decu: { main: '#475569', light: 'bg-[#F8FAFC]', border: 'border-[#CBD5E1]', text: 'text-[#334155]' },
  fier: { main: '#B45309', light: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', text: 'text-[#78350F]' },
  calme: { main: '#0284C7', light: 'bg-[#F0F9FF]', border: 'border-[#BAE6FD]', text: 'text-[#075985]' },
  tendresse: { main: '#DB2777', light: 'bg-[#FDF2F8]', border: 'border-[#FBCFE8]', text: 'text-[#9D174D]' },
  emerveille: { main: '#7C3AED', light: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]', text: 'text-[#5B21B6]' },
  reconnaissant: { main: '#15803D', light: 'bg-[#F0FDF4]', border: 'border-[#BBF7D0]', text: 'text-[#166534]' },
};

export function PetitWarriorEmotionsGame({ emotion }: { emotion: WarriorEmotionKind }) {
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const questions = QUESTIONS_BY_EMOTION[emotion];
  const current = questions[index];
  const theme = COLOR_MAP[emotion];

  const handleAnswer = (optId: string, correct: boolean) => {
    if (solved) return;
    if (correct) {
      setSolved(true);
    } else {
      setShakeId(optId);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIndex(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className={`${theme.light} border-2 ${theme.border} rounded-3xl p-8 text-center space-y-5`}>
        <div
          className="w-16 h-16 rounded-2xl text-white flex items-center justify-center mx-auto"
          style={{ backgroundColor: theme.main }}
        >
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className={`text-2xl sm:text-3xl font-display font-bold ${theme.text}`}>
          Bravo ! Tu reconnais très bien les émotions de Petit-Guerrier !
        </h3>
        <button
          type="button"
          onClick={restart}
          style={{ backgroundColor: theme.main }}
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
      <div className="flex items-center justify-between text-sm font-medium text-[#6B5A4E]">
        <span>Question {index + 1} sur {questions.length}</span>
        <button
          type="button"
          onClick={restart}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D8C7AE] text-[#2B2520] flex items-center gap-2 hover:bg-[#FAF6EE] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F5EFE3] rounded-3xl p-5 border-2 border-[#E6D5B8]">
        <div className={`md:col-span-4 flex justify-center ${theme.light} rounded-2xl p-4 border ${theme.border}`}>
          <svg viewBox="0 0 130 165" className="w-36 h-44">
            <g transform="translate(5, 6)">
              <PetitGuerrierCharacter mood={current.mood} />
            </g>
          </svg>
        </div>

        <div className="md:col-span-8 space-y-4">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt) => {
              const isShaking = shakeId === opt.id;
              const isChosen = solved && opt.correct;
              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAnswer(opt.id, opt.correct)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[76px] rounded-2xl p-4 border-2 font-display font-bold text-lg transition-colors cursor-pointer ${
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
                {index + 1 < questions.length ? 'Suivant' : 'Terminer'}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
