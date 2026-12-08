import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { SpaceBookId } from '../../types';
import { AstronautCharacter, AstronautMood } from '../illustrations/SpaceAssets';

interface SpaceEmotionQ {
  id: number;
  prompt: string;
  mood: AstronautMood;
  suitColor: string;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS_BY_BOOK: Record<SpaceBookId, SpaceEmotionQ[]> = {
  'espace-emotions': [
    {
      id: 1,
      prompt: 'Solal voit une grande ombre derrière un rocher et son ventre se serre. Quelle émotion ressent-il ?',
      mood: 'scared',
      suitColor: '#3B5BDB',
      options: [
        { id: 'a', label: 'La peur', correct: true },
        { id: 'b', label: 'La fierté', correct: false },
      ],
      success: 'Oui ! Le ventre serré et les grands yeux montrent la peur.',
    },
    {
      id: 2,
      prompt: 'Viktor se moque de lui tous les jours : Solal a une larme et serre les poings. Que ressent-il ?',
      mood: 'crying',
      suitColor: '#3B5BDB',
      options: [
        { id: 'a', label: 'De la tristesse et de la colère', correct: true },
        { id: 'b', label: 'Une grande joie', correct: false },
      ],
      success: 'Exact ! On peut parfois ressentir deux émotions en même temps !',
    },
    {
      id: 3,
      prompt: 'Après avoir osé parler à la commandante Stella, comment se sent Solal ?',
      mood: 'proud',
      suitColor: '#3B5BDB',
      options: [
        { id: 'a', label: 'Soulagé et fier de lui', correct: true },
        { id: 'b', label: 'Toujours fâché', correct: false },
      ],
      success: 'Bravo ! Oser parler de ce que l’on vit apporte un grand soulagement !',
    },
  ],
  'espace-mots': [
    {
      id: 1,
      prompt: 'Quand Lina reçoit une parole méchante, ses yeux brillent de larmes. Comment se sent-elle ?',
      mood: 'crying',
      suitColor: '#7C3AED',
      options: [
        { id: 'a', label: 'Blessée et triste', correct: true },
        { id: 'b', label: 'Très amusée', correct: false },
      ],
      success: 'Oui, les mots piquants font vraiment mal au cœur.',
    },
    {
      id: 2,
      prompt: 'Lina respire calmement avant de demander pardon à Maël. Quelle émotion l’aide à bien parler ?',
      mood: 'calm',
      suitColor: '#7C3AED',
      options: [
        { id: 'a', label: 'Le calme', correct: true },
        { id: 'b', label: 'La panique', correct: false },
      ],
      success: 'Bravo ! Le calme aide à choisir des mots justes et gentils.',
    },
    {
      id: 3,
      prompt: 'Quand ils s’encouragent avec des mots-étoiles, comment se sentent Maël et Lina ?',
      mood: 'happy',
      suitColor: '#2563EB',
      options: [
        { id: 'a', label: 'Joyeux et fiers de leur équipe', correct: true },
        { id: 'b', label: 'Tout seuls', correct: false },
      ],
      success: 'Super ! Les mots qui encouragent mettent de la joie dans le cœur !',
    },
  ],
  'espace-robot-empathie': [
    {
      id: 1,
      prompt: 'Quand les enfants disent à Bip-Bop qu’il est trop lent, que ressent le petit robot ?',
      mood: 'sad',
      suitColor: '#0284C7',
      options: [
        { id: 'a', label: 'Il se sent exclu et triste', correct: true },
        { id: 'b', label: 'Il a envie de faire la fête', correct: false },
      ],
      success: 'Oui ! Être mis de côté fait toujours de la peine.',
    },
    {
      id: 2,
      prompt: 'Nora imagine ce qu’elle ressentirait à la place de Bip-Bop. Comment s’appelle cette qualité ?',
      mood: 'calm',
      suitColor: '#0284C7',
      options: [
        { id: 'a', label: 'L’empathie', correct: true },
        { id: 'b', label: 'La colère', correct: false },
      ],
      success: 'Bravo ! L’empathie, c’est comprendre ce que l’autre ressent dans son cœur.',
    },
    {
      id: 3,
      prompt: 'Une fois invité à guider la chasse aux étoiles, que ressent Bip-Bop ?',
      mood: 'proud',
      suitColor: '#0284C7',
      options: [
        { id: 'a', label: 'De la joie et de la fierté', correct: true },
        { id: 'b', label: 'De la peur', correct: false },
      ],
      success: 'Génial ! Se sentir accepté rend le cœur tout lumineux !',
    },
  ],
  'espace-differences': [
    {
      id: 1,
      prompt: 'Quand le groupe trace une ligne pour rester à part, comment se sentent les habitants de Prisma ?',
      mood: 'sad',
      suitColor: '#DB2777',
      options: [
        { id: 'a', label: 'Tristes d’être rejetés', correct: true },
        { id: 'b', label: 'Très contents', correct: false },
      ],
      success: 'Oui, personne n’aime être mis à l’écart à cause de ses différences.',
    },
    {
      id: 2,
      prompt: 'Maya traverse la ligne pour écouter Pom et Mini-Pouf. Quelle attitude montre-t-elle ?',
      mood: 'happy',
      suitColor: '#DB2777',
      options: [
        { id: 'a', label: 'De la curiosité et de l’ouverture', correct: true },
        { id: 'b', label: 'De la moquerie', correct: false },
      ],
      success: 'Bravo ! Être curieux des autres ouvre la porte à de belles amitiés !',
    },
    {
      id: 3,
      prompt: 'Pendant la ronde arc-en-ciel, que ressentent tous les amis réunis ?',
      mood: 'proud',
      suitColor: '#DB2777',
      options: [
        { id: 'a', label: 'Une immense joie partagée', correct: true },
        { id: 'b', label: 'De l’ennui', correct: false },
      ],
      success: 'Merveilleux ! Ensemble, toutes les différences forment une belle fête !',
    },
  ],
  'espace-vrai-ami': [
    {
      id: 1,
      prompt: 'En voyant Éloa marcher toute seule derrière eux, que sent Timo dans son ventre ?',
      mood: 'sad',
      suitColor: '#0F766E',
      options: [
        { id: 'a', label: 'Un malaise parce que ce n’est pas gentil d’exclure', correct: true },
        { id: 'b', label: 'Une grande fierté', correct: false },
      ],
      success: 'Exact ! Notre cœur nous prévient quand quelque chose n’est pas juste.',
    },
    {
      id: 2,
      prompt: 'Quand Marco l’abandonne dans le cratère, que ressent Timo ?',
      mood: 'crying',
      suitColor: '#0F766E',
      options: [
        { id: 'a', label: 'Il se sent déçu et abandonné', correct: true },
        { id: 'b', label: 'Il rigole beaucoup', correct: false },
      ],
      success: 'Oui, c’est à ce moment qu’il comprend la différence avec un vrai ami.',
    },
    {
      id: 3,
      prompt: 'Quand Éloa lui tend les deux mains pour l’aider, que ressent Timo ?',
      mood: 'happy',
      suitColor: '#0F766E',
      options: [
        { id: 'a', label: 'De la confiance et de la gratitude', correct: true },
        { id: 'b', label: 'De la colère', correct: false },
      ],
      success: 'Bravo ! Un vrai ami nous fait sentir en confiance et respecté !',
    },
  ],
  'espace-dire-non': [
    {
      id: 1,
      prompt: 'Quand Hugo lui prend ses affaires sans demander, comment est le ventre de Yanis ?',
      mood: 'scared',
      suitColor: '#DC2626',
      options: [
        { id: 'a', label: 'Tout crispé et mal à l’aise', correct: true },
        { id: 'b', label: 'Tout léger et rigolo', correct: false },
      ],
      success: 'Oui ! Quand on se sent mal à l’aise, c’est le signal qu’on peut dire NON.',
    },
    {
      id: 2,
      prompt: 'Yanis se tient bien droit et dit « NON Hugo ! Laisse ma feuille ! ». Quelle attitude a-t-il ?',
      mood: 'firm',
      suitColor: '#DC2626',
      options: [
        { id: 'a', label: 'Il est calme, clair et courageux', correct: true },
        { id: 'b', label: 'Il est méchant', correct: false },
      ],
      success: 'Bravo ! Dire non clairement n’est pas méchant : c’est se faire respecter !',
    },
    {
      id: 3,
      prompt: 'Une fois que Hugo s’excuse et s’arrête, que ressent Yanis ?',
      mood: 'proud',
      suitColor: '#DC2626',
      options: [
        { id: 'a', label: 'Fier, fort et libre de dessiner en paix', correct: true },
        { id: 'b', label: 'Encore plus inquiet', correct: false },
      ],
      success: 'Super ! Savoir se protéger avec des mots justes donne confiance en soi !',
    },
  ],
  'espace-demander-aide': [
    {
      id: 1,
      prompt: 'Tant qu’Inès garde ce mauvais secret toute seule, comment se sent-elle ?',
      mood: 'crying',
      suitColor: '#4F46E5',
      options: [
        { id: 'a', label: 'Inquiète, triste et écrasée comme par un rocher', correct: true },
        { id: 'b', label: 'Tranquille et légère', correct: false },
      ],
      success: 'Oui, un souci gardé pour soi pèse très lourd sur le cœur.',
    },
    {
      id: 2,
      prompt: 'Quand le professeur Orion l’écoute sans la juger, que commence-t-elle à ressentir ?',
      mood: 'calm',
      suitColor: '#4F46E5',
      options: [
        { id: 'a', label: 'De la confiance et du courage', correct: true },
        { id: 'b', label: 'De la colère', correct: false },
      ],
      success: 'Bravo ! Les adultes de confiance sont là pour nous rassurer.',
    },
    {
      id: 3,
      prompt: 'À la fin, en regardant la comète au télescope, comment se sent Inès ?',
      mood: 'happy',
      suitColor: '#4F46E5',
      options: [
        { id: 'a', label: 'En sécurité et apaisée', correct: true },
        { id: 'b', label: 'Seule dans son coin', correct: false },
      ],
      success: 'Merveilleux ! Parler à un adulte ramène toujours la sécurité !',
    },
  ],
  'espace-inclure': [
    {
      id: 1,
      prompt: 'Assis sur son rocher orange, les antennes baissées, que ressent Zuzu ?',
      mood: 'sad',
      suitColor: '#EA580C',
      options: [
        { id: 'a', label: 'De la solitude et de la tristesse', correct: true },
        { id: 'b', label: 'De la fierté', correct: false },
      ],
      success: 'Oui, regarder les autres jouer sans être invité rend très triste.',
    },
    {
      id: 2,
      prompt: 'Quand Camille lui demande « Tu veux venir dans notre équipe ? », comment réagit Zuzu ?',
      mood: 'happy',
      suitColor: '#EA580C',
      options: [
        { id: 'a', label: 'Ses yeux brillent de joie et ses antennes se redressent !', correct: true },
        { id: 'b', label: 'Il devient encore plus triste', correct: false },
      ],
      success: 'Bravo ! Une simple invitation peut illuminer toute une journée !',
    },
    {
      id: 3,
      prompt: 'Que ressent Camille en voyant Zuzu rire avec tout le groupe ?',
      mood: 'proud',
      suitColor: '#EA580C',
      options: [
        { id: 'a', label: 'Un grand bonheur dans son cœur', correct: true },
        { id: 'b', label: 'De l’ennui', correct: false },
      ],
      success: 'Super ! Inclure quelqu’un fait plaisir à l’autre et à nous aussi !',
    },
  ],
  'espace-gentillesse': [
    {
      id: 1,
      prompt: 'Quand Léa s’est fait mal au genou et que Sacha reste près d’elle, comment se sent-elle ?',
      mood: 'calm',
      suitColor: '#DB2777',
      options: [
        { id: 'a', label: 'Réconfortée et moins seule', correct: true },
        { id: 'b', label: 'Encore plus fâchée', correct: false },
      ],
      success: 'Oui ! Quelques mots doux apaisent vite les petits bobos et le cœur.',
    },
    {
      id: 2,
      prompt: 'Comment se sent le voisin quand Sacha partage son biscuit doré en deux ?',
      mood: 'happy',
      suitColor: '#059669',
      options: [
        { id: 'a', label: 'Touché et reconnaissant', correct: true },
        { id: 'b', label: 'Triste', correct: false },
      ],
      success: 'Bravo ! Partager met de la chaleur dans le cœur !',
    },
    {
      id: 3,
      prompt: 'En voyant toute la Station Nova briller, quelle émotion ressent Sacha ?',
      mood: 'proud',
      suitColor: '#059669',
      options: [
        { id: 'a', label: 'Une douce fierté et beaucoup de joie', correct: true },
        { id: 'b', label: 'De la peur', correct: false },
      ],
      success: 'Merveilleux ! Faire du bien autour de soi rend très heureux !',
    },
  ],
  'espace-regles': [
    {
      id: 1,
      prompt: 'Pendant la journée sans aucune règle, comment se sentent les enfants au milieu des bousculades ?',
      mood: 'scared',
      suitColor: '#1D4ED8',
      options: [
        { id: 'a', label: 'Fatigués, stressés et pas en sécurité', correct: true },
        { id: 'b', label: 'Calmes et détendus', correct: false },
      ],
      success: 'Oui ! Sans règles, on a du mal à se sentir rassuré et respecté.',
    },
    {
      id: 2,
      prompt: 'Quand chacun peut donner son idée pour choisir les règles ensemble, que ressent-on ?',
      mood: 'calm',
      suitColor: '#1D4ED8',
      options: [
        { id: 'a', label: 'Écouté et respecté', correct: true },
        { id: 'b', label: 'Oublié', correct: false },
      ],
      success: 'Bravo ! Construire et comprendre les règles aide à mieux les respecter !',
    },
    {
      id: 3,
      prompt: 'À la fin, dans la Base Étoile apaisée, que ressentent tous les explorateurs ?',
      mood: 'proud',
      suitColor: '#1D4ED8',
      options: [
        { id: 'a', label: 'De la joie et de la sérénité pour jouer ensemble', correct: true },
        { id: 'b', label: 'De la colère', correct: false },
      ],
      success: 'Super ! Les bonnes règles protègent la joie de toute la base !',
    },
  ],
};

export function SpaceEmotionsGame({ bookId }: { bookId: SpaceBookId }) {
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIndex(0);
    setSolved(false);
    setShakeId(null);
    setFinished(false);
  }, [bookId]);

  const questions = QUESTIONS_BY_BOOK[bookId];
  const current = questions[index] ?? questions[0];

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
      <div className="bg-[#EEF2FF] border-2 border-[#C7D2FE] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#3B5BDB] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1E3A8A]">
          Bravo ! Tu comprends très bien les émotions des petits astronautes !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#3B5BDB] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:opacity-95 active:scale-95 transition-transform cursor-pointer"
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
        <div className="md:col-span-4 flex justify-center bg-[#172554] rounded-2xl p-4 border-2 border-[#334155]">
          <svg viewBox="0 0 130 165" className="w-36 h-44">
            <g transform="translate(5, 6)">
              <AstronautCharacter mood={current.mood} suitColor={current.suitColor} />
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#3B5BDB] text-[#2B2520]'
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
