import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import { SpaceBookId } from '../../types';
import {
  AlienFriendCharacter,
  AstronautCharacter,
  BaseRulesBoard,
  CommanderCharacter,
  EmotionCompass,
  KindnessLantern,
  LittleRobotCharacter,
  NonShield,
  WordStar,
} from '../illustrations/SpaceAssets';

interface MissionRound {
  id: number;
  prompt: string;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const MISSIONS_BY_BOOK: Record<SpaceBookId, MissionRound[]> = {
  'espace-emotions': [
    {
      id: 1,
      prompt: 'Sur la Planète Soleil, le cœur de Solal saute et pétille de rire. Quelle émotion nomme-t-il ?',
      options: [
        { id: 'a', label: 'La joie (jaune doré)', correct: true },
        { id: 'b', label: 'La peur (vert)', correct: false },
      ],
      success: 'Bravo ! Nommer sa joie aide à la savourer encore plus !',
    },
    {
      id: 2,
      prompt: 'Viktor se moque de Solal tous les jours au réfectoire et cache ses bottes. Qu’est-ce que c’est ?',
      options: [
        { id: 'a', label: 'Une petite blague sans importance', correct: false },
        { id: 'b', label: 'Des moqueries répétées qui blessent (du harcèlement)', correct: true },
      ],
      success: 'Oui ! Quand les moqueries se répètent et font mal, ce n’est jamais un jeu.',
    },
    {
      id: 3,
      prompt: 'Que choisit de faire Solal pour ne plus rester seul avec sa tristesse et sa colère ?',
      options: [
        { id: 'a', label: 'Il va en parler clairement à la commandante Stella', correct: true },
        { id: 'b', label: 'Il se cache dans sa cabine sans rien dire', correct: false },
      ],
      success: 'Super ! Parler de ce que l’on ressent à un adulte de confiance libère le cœur !',
    },
  ],
  'espace-mots': [
    {
      id: 1,
      prompt: 'Lina crie « Tu es nul ! » à Maël. À quoi ressemble cette parole dans le vaisseau ?',
      options: [
        { id: 'a', label: 'À une grosse météorite grise qui fait mal au cœur', correct: true },
        { id: 'b', label: 'À une petite étoile toute douce', correct: false },
      ],
      success: 'Exact ! Les mots méchants blessent à l’intérieur, même sans laisser de bleu.',
    },
    {
      id: 2,
      prompt: 'Quelle phrase est un vrai « mot-étoile » qui aide à réparer après une dispute ?',
      options: [
        { id: 'a', label: '« Pardon, j’étais fâchée. On répare le satellite ensemble ? »', correct: true },
        { id: 'b', label: '« Je ne te parle plus jamais ! »', correct: false },
      ],
      success: 'Bravo ! Demander pardon et proposer de réparer fait disparaître les météorites !',
    },
    {
      id: 3,
      prompt: 'Que découvre-t-on à bord du Vaisseau Lumière au sujet de nos paroles ?',
      options: [
        { id: 'a', label: 'Les mots ont un vrai pouvoir : ils peuvent blesser ou faire du bien', correct: true },
        { id: 'b', label: 'Les mots n’ont aucun effet sur les autres', correct: false },
      ],
      success: 'Merveilleux ! On peut toujours choisir des mots qui construisent et encouragent !',
    },
  ],
  'espace-robot-empathie': [
    {
      id: 1,
      prompt: 'Bip-Bop est laissé tout seul derrière le rocher lunaire. Que fait Nora pour comprendre ce qu’il ressent ?',
      options: [
        { id: 'a', label: 'Elle se met à sa place et imagine sa peine', correct: true },
        { id: 'b', label: 'Elle continue la course sans le regarder', correct: false },
      ],
      success: 'Bravo ! Se mettre à la place de l’autre, c’est faire preuve d’empathie !',
    },
    {
      id: 2,
      prompt: 'Bip-Bop ne saute pas très haut avec ses roues. Comment Nora l’inclut-elle dans le jeu ?',
      options: [
        { id: 'a', label: 'En lui donnant un super rôle avec son phare bleu lumineux', correct: true },
        { id: 'b', label: 'En lui demandant de regarder seulement', correct: false },
      ],
      success: 'Génial ! Chacun a des talents différents pour participer à l’équipe !',
    },
    {
      id: 3,
      prompt: 'Comment réagissent les autres enfants quand Nora leur explique la peine de Bip-Bop ?',
      options: [
        { id: 'a', label: 'Ils s’excusent et l’invitent à guider la chasse aux étoiles', correct: true },
        { id: 'b', label: 'Ils partent se cacher dans le dôme', correct: false },
      ],
      success: 'Super ! Comprendre ce que vit l’autre aide tout le monde à devenir plus gentil !',
    },
  ],
  'espace-differences': [
    {
      id: 1,
      prompt: 'Sur la Planète Prisma, pourquoi certains astronautes refusent-ils d’abord de jouer avec les habitants ?',
      options: [
        { id: 'a', label: 'Parce qu’ils sont différents par la taille, la couleur et la voix', correct: true },
        { id: 'b', label: 'Parce qu’il fait trop nuit', correct: false },
      ],
      success: 'Oui, parfois la différence surprend au début, mais elle n’empêche jamais d’être amis !',
    },
    {
      id: 2,
      prompt: 'Quand le ballon reste coincé en haut du cristal et que la clé tombe sous une racine, qui aide ?',
      options: [
        { id: 'a', label: 'Filo le très grand et Mini-Pouf le tout petit !', correct: true },
        { id: 'b', label: 'Personne ne peut aider', correct: false },
      ],
      success: 'Bravo ! Chaque différence est une vraie force pour toute l’équipe !',
    },
    {
      id: 3,
      prompt: 'Que compare Maya à l’amitié sur la Planète Prisma ?',
      options: [
        { id: 'a', label: 'Un bel arc-en-ciel riche de mille couleurs différentes', correct: true },
        { id: 'b', label: 'Un mur tout gris d’une seule couleur', correct: false },
      ],
      success: 'Magnifique ! Nos différences rendent la vie ensemble plus belle !',
    },
  ],
  'espace-vrai-ami': [
    {
      id: 1,
      prompt: 'Marco dit à Timo : « On laisse Éloa derrière ! » et refuse de partager sa gourde. Agit-il comme un vrai ami ?',
      options: [
        { id: 'a', label: 'Non, un vrai ami n’exclut pas et ne commande pas', correct: true },
        { id: 'b', label: 'Oui, c’est super de laisser les autres seuls', correct: false },
      ],
      success: 'Exactement ! Quelqu’un qui exclut ou abandonne en chemin n’agit pas en vrai ami.',
    },
    {
      id: 2,
      prompt: 'Quand la botte de Timo est coincée dans le cratère, que fait Éloa ?',
      options: [
        { id: 'a', label: 'Elle court l’aider, partage son eau et allège son sac', correct: true },
        { id: 'b', label: 'Elle continue pour arriver première', correct: false },
      ],
      success: 'Bravo ! Un vrai ami aide, écoute, partage et ne laisse pas tomber !',
    },
    {
      id: 3,
      prompt: 'À la fin, à quelle condition Marco peut-il rejoindre l’équipe de Timo et Éloa ?',
      options: [
        { id: 'a', label: 'En respectant, partageant et n’excluant plus personne', correct: true },
        { id: 'b', label: 'En gardant tous les cristaux pour lui', correct: false },
      ],
      success: 'Super ! On peut toujours apprendre à devenir un vrai ami !',
    },
  ],
  'espace-dire-non': [
    {
      id: 1,
      prompt: 'Hugo tire le casque de Yanis et prend ses affaires sans demander. Yanis a-t-il le droit de refuser ?',
      options: [
        { id: 'a', label: 'Oui ! On a toujours le droit de dire NON à ce qui ne nous plaît pas', correct: true },
        { id: 'b', label: 'Non, il doit laisser faire sans rien dire', correct: false },
      ],
      success: 'Oui ! Ton corps, tes affaires et ton espace méritent toujours le respect !',
    },
    {
      id: 2,
      prompt: 'Comment Yanis utilise-t-il son Bouclier du « Non » face à Hugo ?',
      options: [
        { id: 'a', label: 'Il se tient droit, regarde dans les yeux et dit calmement « NON, arrête ! »', correct: true },
        { id: 'b', label: 'Il pousse Hugo par terre en criant des insultes', correct: false },
      ],
      success: 'Bravo ! Des mots justes et fermes protègent bien mieux que la violence !',
    },
    {
      id: 3,
      prompt: 'Et si un camarade n’écoute toujours pas ton « NON », que dois-tu faire ?',
      options: [
        { id: 'a', label: 'T’éloigner et prévenir tout de suite un adulte de confiance', correct: true },
        { id: 'b', label: 'Ne rien dire et rester tout seul', correct: false },
      ],
      success: 'Parfait ! C’est la règle d’or pour rester en sécurité !',
    },
  ],
  'espace-demander-aide': [
    {
      id: 1,
      prompt: 'Deux grands interdisent à Inès d’approcher du télescope et lui disent de ne rien raconter. Quel genre de secret est-ce ?',
      options: [
        { id: 'a', label: 'Un mauvais secret qui fait peur : il faut en parler à un adulte', correct: true },
        { id: 'b', label: 'Un joli secret qu’il faut garder toute sa vie', correct: false },
      ],
      success: 'Exact ! Les secrets qui font peur ou rendent triste ne doivent jamais être gardés.',
    },
    {
      id: 2,
      prompt: 'Demander de l’aide à un adulte quand on vit une situation difficile, qu’est-ce que c’est ?',
      options: [
        { id: 'a', label: 'Un geste très courageux pour se protéger', correct: true },
        { id: 'b', label: 'Être un bébé ou un rapporteur', correct: false },
      ],
      success: 'Bravo ! Demander de l’aide, c’est trouver du soutien pour être en sécurité !',
    },
    {
      id: 3,
      prompt: 'Que se passe-t-il dès qu’Inès raconte son souci à la commandante Stella ?',
      options: [
        { id: 'a', label: 'Le lourd rocher disparaît et les adultes règlent le problème', correct: true },
        { id: 'b', label: 'Elle doit régler le problème toute seule', correct: false },
      ],
      success: 'Super ! On n’est jamais obligé de garder un problème pour soi !',
    },
  ],
  'espace-inclure': [
    {
      id: 1,
      prompt: 'Sur Mars, Camille aperçoit Zuzu assis tout seul sur un rocher orange. Que décide-t-elle ?',
      options: [
        { id: 'a', label: 'De l’inviter dans son équipe pour jouer à trois', correct: true },
        { id: 'b', label: 'De jouer seulement avec son meilleur ami', correct: false },
      ],
      success: 'Bravo ! Ouvrir son cercle de jeu rend tout le monde plus heureux !',
    },
    {
      id: 2,
      prompt: 'Quelle surprise découvrent les enfants en invitant Zuzu comme copilote ?',
      options: [
        { id: 'a', label: 'Zuzu connaît des passages secrets vers une grotte brillante !', correct: true },
        { id: 'b', label: 'Le rover tombe en panne', correct: false },
      ],
      success: 'Génial ! Inclure quelqu’un apporte toujours de belles découvertes !',
    },
    {
      id: 3,
      prompt: 'Quel bon réflexe gardent désormais les enfants avant chaque jeu sur Mars ?',
      options: [
        { id: 'a', label: 'Regarder autour d’eux pour vérifier que personne ne reste seul', correct: true },
        { id: 'b', label: 'Courir très vite sans regarder les autres', correct: false },
      ],
      success: 'Merveilleux ! Personne tout seul sur Mars, ni dans la cour !',
    },
  ],
  'espace-gentillesse': [
    {
      id: 1,
      prompt: 'Que se passe-t-il dans la Station Nova chaque fois que Sacha fait un petit geste gentil ?',
      options: [
        { id: 'a', label: 'Une lanterne dorée s’allume et l’ambiance devient chaleureuse', correct: true },
        { id: 'b', label: 'La station devient encore plus sombre', correct: false },
      ],
      success: 'Oui ! Les petits gestes simples mettent beaucoup de lumière autour de nous !',
    },
    {
      id: 2,
      prompt: 'Quels sont les quatre gestes simples de Sacha dans l’histoire ?',
      options: [
        { id: 'a', label: 'Aider, réconforter, partager et inviter', correct: true },
        { id: 'b', label: 'Crier, pousser, garder pour soi et ignorer', correct: false },
      ],
      success: 'Bravo ! Quatre gestes tout simples mais tellement puissants !',
    },
    {
      id: 3,
      prompt: 'Pourquoi la gentillesse est-elle magique dans toute la station ?',
      options: [
        { id: 'a', label: 'Parce qu’elle donne envie aux autres d’être gentils à leur tour !', correct: true },
        { id: 'b', label: 'Parce qu’elle ne sert qu’une seule fois', correct: false },
      ],
      success: 'Exactement ! La gentillesse est contagieuse et illumine tout un groupe !',
    },
  ],
  'espace-regles': [
    {
      id: 1,
      prompt: 'Que s’est-il passé dans la Base Étoile quand les enfants ont essayé une journée sans aucune règle ?',
      options: [
        { id: 'a', label: 'Il y a eu des bousculades, trop de bruit et personne ne s’amusait', correct: true },
        { id: 'b', label: 'Tout le monde était très calme et en sécurité', correct: false },
      ],
      success: 'Eh oui ! Sans règles, les jeux deviennent vite compliqués et moins rassurants.',
    },
    {
      id: 2,
      prompt: 'À quoi servent vraiment les règles de la Base Étoile ?',
      options: [
        { id: 'a', label: 'À aider tout le monde à se sentir en sécurité, écouté et respecté', correct: true },
        { id: 'b', label: 'À empêcher les enfants de jouer', correct: false },
      ],
      success: 'Bravo ! Les règles protègent chacun pour bien vivre ensemble !',
    },
    {
      id: 3,
      prompt: 'Comment se sent Tom une fois que les 4 règles d’or sont respectées ?',
      options: [
        { id: 'a', label: 'Plus libre, plus rassuré et ravi de jouer avec ses amis', correct: true },
        { id: 'b', label: 'Tout triste dans son coin', correct: false },
      ],
      success: 'Super ! Avec de bonnes règles, on profite encore mieux de chaque moment !',
    },
  ],
};

const BOOK_ACCENTS: Record<SpaceBookId, { color: string; bg: string; border: string; text: string }> = {
  'espace-emotions': { color: '#3B5BDB', bg: 'bg-[#EEF2FF]', border: 'border-[#C7D2FE]', text: 'text-[#1E3A8A]' },
  'espace-mots': { color: '#7C3AED', bg: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]', text: 'text-[#5B21B6]' },
  'espace-robot-empathie': { color: '#0284C7', bg: 'bg-[#F0F9FF]', border: 'border-[#BAE6FD]', text: 'text-[#075985]' },
  'espace-differences': { color: '#DB2777', bg: 'bg-[#FDF2F8]', border: 'border-[#FBCFE8]', text: 'text-[#9D174D]' },
  'espace-vrai-ami': { color: '#0F766E', bg: 'bg-[#F0FDFA]', border: 'border-[#99F6E4]', text: 'text-[#115E59]' },
  'espace-dire-non': { color: '#DC2626', bg: 'bg-[#FEF2F2]', border: 'border-[#FECACA]', text: 'text-[#991B1B]' },
  'espace-demander-aide': { color: '#4F46E5', bg: 'bg-[#EEF2FF]', border: 'border-[#C7D2FE]', text: 'text-[#312E81]' },
  'espace-inclure': { color: '#EA580C', bg: 'bg-[#FFF7ED]', border: 'border-[#FED7AA]', text: 'text-[#9A3412]' },
  'espace-gentillesse': { color: '#059669', bg: 'bg-[#ECFDF5]', border: 'border-[#A7F3D0]', text: 'text-[#065F46]' },
  'espace-regles': { color: '#1D4ED8', bg: 'bg-[#EFF6FF]', border: 'border-[#BFDBFE]', text: 'text-[#1E3A8A]' },
};

export function SpaceStoryActivityGame({ bookId }: { bookId: SpaceBookId }) {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIdx(0);
    setSolved(false);
    setShakeId(null);
    setFinished(false);
  }, [bookId]);

  const rounds = MISSIONS_BY_BOOK[bookId];
  const current = rounds[idx] ?? rounds[0];
  const theme = BOOK_ACCENTS[bookId];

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
      <div className={`${theme.bg} border-2 ${theme.border} rounded-3xl p-8 text-center space-y-5`}>
        <div
          className="w-16 h-16 rounded-2xl text-white flex items-center justify-center mx-auto"
          style={{ backgroundColor: theme.color }}
        >
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className={`text-2xl sm:text-3xl font-display font-bold ${theme.text}`}>
          Mission spatiale accomplie ! Tu as tout compris !
        </h3>
        <button
          type="button"
          onClick={restart}
          style={{ backgroundColor: theme.color }}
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
            Mission {idx + 1} sur {rounds.length}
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

      {/* Cosmic Illustration Banner */}
      <div className="w-full rounded-3xl bg-[#172554] border-2 border-[#334155] p-4 overflow-hidden">
        <svg viewBox="0 0 560 190" className="w-full max-w-xl h-auto mx-auto block">
          <circle cx="70" cy="34" r="2.5" fill="#FEF08A" />
          <circle cx="195" cy="24" r="2" fill="#FFFFFF" />
          <circle cx="445" cy="36" r="2.5" fill="#FEF08A" />
          <circle cx="510" cy="54" r="2" fill="#FFFFFF" />
          <rect x="24" y="150" width="512" height="28" rx="14" fill="#334155" />

          <g transform="translate(105, 16)">
            <AstronautCharacter
              suitColor={theme.color}
              mood={solved ? 'proud' : 'happy'}
            />
          </g>

          <g transform="translate(345, 52)">
            {bookId === 'espace-emotions' && <EmotionCompass activeColor="#FACC15" scale={1.15} />}
            {bookId === 'espace-mots' && <WordStar label="DOUX" scale={1.25} />}
            {bookId === 'espace-robot-empathie' && (
              <g transform="translate(0, -20)">
                <LittleRobotCharacter facing="left" mood={solved ? 'happy' : 'sad'} lightOn={solved} />
              </g>
            )}
            {bookId === 'espace-differences' && (
              <g transform="translate(0, -14)">
                <AlienFriendCharacter kind="round_coral" mood="happy" />
              </g>
            )}
            {bookId === 'espace-vrai-ami' && (
              <g transform="translate(0, -34)">
                <AstronautCharacter suitColor="#10B981" facing="left" mood="happy" />
              </g>
            )}
            {bookId === 'espace-dire-non' && <NonShield scale={1.08} />}
            {bookId === 'espace-demander-aide' && (
              <g transform="translate(0, -56)">
                <CommanderCharacter role="stella" facing="left" scale={0.9} />
              </g>
            )}
            {bookId === 'espace-inclure' && (
              <g transform="translate(10, 8)">
                <AlienFriendCharacter kind="tiny_violet" mood="happy" />
              </g>
            )}
            {bookId === 'espace-gentillesse' && <KindnessLantern lit scale={1.35} />}
            {bookId === 'espace-regles' && (
              <g transform="translate(-30, -24) scale(0.9)">
                <BaseRulesBoard rulesChecked={solved ? 4 : 2} />
              </g>
            )}
          </g>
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
            {idx + 1 < rounds.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
