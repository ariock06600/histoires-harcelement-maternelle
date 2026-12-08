import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Sparkles, Star } from 'lucide-react';
import { SpaceBookId } from '../../types';

interface SortItem {
  id: string;
  text: string;
  bucket: 'good' | 'bad';
  feedback: string;
}

interface ChallengeConfig {
  mode: 'sort' | 'count_add' | 'compass';
  title: string;
  instruction: string;
  accent: string;
  goodLabel?: string;
  badLabel?: string;
  items?: SortItem[];
  mathRounds?: { left: number; right: number; story: string }[];
  compassRounds?: { situation: string; emotion: string; color: string; choices: string[] }[];
}

const CHALLENGES: Record<SpaceBookId, ChallengeConfig> = {
  'espace-emotions': {
    mode: 'compass',
    title: 'La Boussole des Émotions',
    instruction: 'Choisis le bon nom d’émotion pour chaque aventure spatiale de Solal !',
    accent: '#3B5BDB',
    compassRounds: [
      {
        situation: 'Solal saute très haut sur les cristaux chantants en riant aux éclats.',
        emotion: 'La Joie',
        color: '#D97706',
        choices: ['La Joie', 'La Peur', 'La Tristesse'],
      },
      {
        situation: 'Un bruit bizarre derrière un rocher serre le ventre de Solal.',
        emotion: 'La Peur',
        color: '#0F766E',
        choices: ['La Fierté', 'La Peur', 'La Joie'],
      },
      {
        situation: 'Solal inspire doucement et souffle lentement en regardant les étoiles.',
        emotion: 'Le Calme',
        color: '#0284C7',
        choices: ['La Colère', 'Le Calme', 'La Peur'],
      },
      {
        situation: 'Solal a osé parler à la commandante et son cœur est tout chaud.',
        emotion: 'La Fierté',
        color: '#7C3AED',
        choices: ['La Tristesse', 'La Colère', 'La Fierté'],
      },
    ],
  },
  'espace-mots': {
    mode: 'sort',
    title: 'Mots-Étoiles ou Mots-Météorites ?',
    instruction: 'Trie chaque phrase : fait-elle du bien (Mot-Étoile) ou fait-elle du mal (Mot-Météorite) ?',
    accent: '#7C3AED',
    goodLabel: 'Mot-Étoile (fait du bien)',
    badLabel: 'Mot-Météorite (fait mal)',
    items: [
      { id: '1', text: '« Tu vas y arriver, je t’aide ! »', bucket: 'good', feedback: 'Super ! C’est un beau mot-étoile qui encourage !' },
      { id: '2', text: '« Tu es nul, tu casses tout ! »', bucket: 'bad', feedback: 'Oui, ça c’est un mot-météorite qui blesse le cœur.' },
      { id: '3', text: '« Pardon, on répare ensemble ? »', bucket: 'good', feedback: 'Bravo ! Un mot-étoile qui répare l’amitié !' },
      { id: '4', text: '« Personne ne t’aime ici ! »', bucket: 'bad', feedback: 'Exact ! C’est un mot-météorite très piquant.' },
      { id: '5', text: '« Merci, tu es un super coéquipier ! »', bucket: 'good', feedback: 'Merveilleux ! Un mot-étoile qui fait sourire !' },
    ],
  },
  'espace-robot-empathie': {
    mode: 'count_add',
    title: 'Les Cristaux de Bip-Bop (Additions jusqu’à 10)',
    instruction: 'Aide Bip-Bop et Nora à additionner tous les cristaux trouvés sur la Lune !',
    accent: '#0284C7',
    mathRounds: [
      { left: 3, right: 2, story: 'Bip-Bop trouve 3 cristaux bleus et Nora trouve 2 cristaux dorés. Combien en ont-ils ensemble ?' },
      { left: 4, right: 3, story: 'Dans le cratère nord, ils découvrent 4 cristaux, puis 3 autres plus loin. Combien en tout ?' },
      { left: 5, right: 4, story: 'Toute l’équipe réunit 5 cristaux lumineux et 4 petits éclats d’étoiles. Quel est le total ?' },
      { left: 6, right: 4, story: 'Dernier cratère : 6 cristaux de Nora + 4 cristaux de Bip-Bop ! Combien cela fait-il ?' },
    ],
  },
  'espace-differences': {
    mode: 'sort',
    title: 'Accueil ou Rejet sur Prisma ?',
    instruction: 'Classe chaque attitude : aide-t-elle à devenir amis malgré nos différences ?',
    accent: '#DB2777',
    goodLabel: 'Accueillir les différences',
    badLabel: 'Rejeter les différences',
    items: [
      { id: '1', text: 'Prendre le temps d’écouter quelqu’un qui parle autrement', bucket: 'good', feedback: 'Oui ! Écouter avec attention rapproche tout le monde !' },
      { id: '2', text: 'Tracer une ligne pour jouer seulement entre ceux qui se ressemblent', bucket: 'bad', feedback: 'Exact, ça met les autres de côté.' },
      { id: '3', text: 'Découvrir les talents de chacun (grand, petit, calme ou musicien)', bucket: 'good', feedback: 'Bravo ! Chaque différence est une richesse !' },
      { id: '4', text: 'Se moquer de la couleur ou de la forme d’un voisin', bucket: 'bad', feedback: 'Oui, se moquer blesse et empêche de se faire des amis.' },
    ],
  },
  'espace-vrai-ami': {
    mode: 'sort',
    title: 'Vrai Ami ou Comportement qui Exclut ?',
    instruction: 'Sur la Planète Mystère, reconnais ce que fait un vrai ami !',
    accent: '#0F766E',
    goodLabel: 'Attitude de Vrai Ami',
    badLabel: 'Comportement qui Exclut',
    items: [
      { id: '1', text: 'Aider son camarade coincé dans un cratère', bucket: 'good', feedback: 'Bravo ! Un vrai ami tend toujours la main !' },
      { id: '2', text: 'Dire « On laisse Éloa derrière ! »', bucket: 'bad', feedback: 'Exact ! Exclure quelqu’un n’est pas de la vraie amitié.' },
      { id: '3', text: 'Partager sa gourde et porter ensemble le sac lourd', bucket: 'good', feedback: 'Oui ! Partager et s’entraider, c’est la vraie amitié !' },
      { id: '4', text: 'Abandonner son coéquipier pour arriver premier', bucket: 'bad', feedback: 'Oui, un vrai ami ne laisse jamais tomber !' },
    ],
  },
  'espace-dire-non': {
    mode: 'sort',
    title: 'Charger le Bouclier du « Non »',
    instruction: 'Choisis les phrases qui protègent bien Yanis (claires et respectueuses) !',
    accent: '#DC2626',
    goodLabel: 'Bon Bouclier du NON',
    badLabel: 'Ne protège pas bien',
    items: [
      { id: '1', text: '« NON, je n’aime pas ça. Arrête ! »', bucket: 'good', feedback: 'Parfait ! C’est clair, ferme et respectueux !' },
      { id: '2', text: 'Taper son camarade très fort sans parler', bucket: 'bad', feedback: 'Exact ! On se protège avec des mots justes, pas en tapant.' },
      { id: '3', text: '« Non, ne prends pas mes affaires sans demander. »', bucket: 'good', feedback: 'Bravo ! Tu poses tes limites très clairement !' },
      { id: '4', text: 'Rester silencieux même quand on a mal au ventre', bucket: 'bad', feedback: 'Oui ! On a toujours le droit de dire non quand ça ne nous plaît pas.' },
      { id: '5', text: 'S’éloigner et prévenir un adulte si l’autre n’écoute pas', bucket: 'good', feedback: 'Super ! C’est la règle d’or de sécurité !' },
    ],
  },
  'espace-demander-aide': {
    mode: 'sort',
    title: 'Bon Secret ou Mauvais Secret ?',
    instruction: 'Aide Inès à trier les jolis secrets et les mauvais secrets dont il faut parler à un adulte !',
    accent: '#4F46E5',
    goodLabel: 'Joli secret (qui fait sourire)',
    badLabel: 'Mauvais secret (en parler à un adulte !)',
    items: [
      { id: '1', text: 'Un dessin surprise pour l’anniversaire de maman', bucket: 'good', feedback: 'Oui ! Ça c’est une jolie surprise qui fait sourire !' },
      { id: '2', text: 'Quelqu’un qui t’embête et t’interdit de le dire aux adultes', bucket: 'bad', feedback: 'Bravo ! Il faut TOUJOURS en parler à un adulte de confiance !' },
      { id: '3', text: 'Un problème qui te donne mal au ventre et t’empêche de jouer', bucket: 'bad', feedback: 'Exact ! On ne garde jamais un souci trop lourd pour soi.' },
      { id: '4', text: 'Un gâteau caché pour faire une fête à son ami', bucket: 'good', feedback: 'Miam ! Un joli secret qui va bientôt être révélé !' },
    ],
  },
  'espace-inclure': {
    mode: 'count_add',
    title: 'Mission Équipe Complète sur Mars',
    instruction: 'Compte combien d’amis jouent ensemble sur Mars quand on invite tout le monde !',
    accent: '#EA580C',
    mathRounds: [
      { left: 2, right: 1, story: 'Camille et son ami sont 2 dans le rover, puis ils invitent 1 nouvel ami : Zuzu ! Combien sont-ils ?' },
      { left: 4, right: 2, story: '4 astronautes jouent au ballon-planète et 2 petits Martiens rejoignent la partie. Combien d’amis en tout ?' },
      { left: 5, right: 3, story: 'Pour le goûter, il y a 5 biscuits à la fraise et 3 biscuits-étoiles. Combien de biscuits à partager ?' },
      { left: 6, right: 3, story: '6 amis forment le cercle et 3 autres arrivent pour danser. Combien sont-ils dans le grand cercle ?' },
    ],
  },
  'espace-gentillesse': {
    mode: 'sort',
    title: 'Allumer les Lanternes de la Station Nova',
    instruction: 'Quels gestes allument les lanternes dorées de la gentillesse ?',
    accent: '#059669',
    goodLabel: 'Allume une lanterne dorée',
    badLabel: 'Laisse la station grise',
    items: [
      { id: '1', text: 'Aider un ami qui a fait tomber toutes ses affaires', bucket: 'good', feedback: 'Ping ! Une lanterne dorée s’allume !' },
      { id: '2', text: 'Passer sans regarder quelqu’un qui pleure', bucket: 'bad', feedback: 'Eh oui, un petit mot de réconfort aurait tellement aidé !' },
      { id: '3', text: 'Partager son goûter avec un camarade qui a oublié le sien', bucket: 'good', feedback: 'Ping ! Une autre lanterne brille très fort !' },
      { id: '4', text: 'Inviter le petit robot timide à construire la fusée', bucket: 'good', feedback: 'Bravo ! Toute la Station Nova s’illumine !' },
    ],
  },
  'espace-regles': {
    mode: 'sort',
    title: 'Les Règles d’Or de la Base Étoile',
    instruction: 'Trie chaque comportement : respecte-t-il les règles pour bien vivre ensemble ?',
    accent: '#1D4ED8',
    goodLabel: 'Respecte les règles de la base',
    badLabel: 'Ne respecte pas les règles',
    items: [
      { id: '1', text: 'Attendre son tour calmement devant le toboggan spatial', bucket: 'good', feedback: 'Bravo ! Comme ça personne ne se fait mal !' },
      { id: '2', text: 'Laisser traîner tous les outils au milieu du couloir', bucket: 'bad', feedback: 'Oups ! Quelqu’un risque de glisser et tomber !' },
      { id: '3', text: 'Lever la main et écouter quand un camarade parle', bucket: 'good', feedback: 'Oui ! Même les petites voix peuvent être entendues !' },
      { id: '4', text: 'Pousser les autres pour passer premier', bucket: 'bad', feedback: 'Non ! On garde toujours des gestes doux.' },
      { id: '5', text: 'Ranger sa fusée à sa place quand le jeu est fini', bucket: 'good', feedback: 'Parfait ! Tout le monde retrouve le matériel en bon état !' },
    ],
  },
};

export function SpaceChallengeGame({ bookId }: { bookId: SpaceBookId }) {
  const cfg = CHALLENGES[bookId];
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeKey, setShakeKey] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setStep(0);
    setSolved(false);
    setShakeKey(null);
    setFinished(false);
  }, [bookId]);

  const totalSteps =
    cfg.mode === 'sort'
      ? cfg.items?.length ?? 0
      : cfg.mode === 'count_add'
        ? cfg.mathRounds?.length ?? 0
        : cfg.compassRounds?.length ?? 0;

  const restart = () => {
    setStep(0);
    setSolved(false);
    setShakeKey(null);
    setFinished(false);
  };

  const next = () => {
    if (step + 1 < totalSteps) {
      setStep((s) => s + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-3xl p-8 text-center space-y-5">
        <div
          className="w-16 h-16 rounded-2xl text-white flex items-center justify-center mx-auto"
          style={{ backgroundColor: cfg.accent }}
        >
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#166534]">
          Bravo champion de l’espace ! Défi réussi à 100 % !
        </h3>
        <button
          type="button"
          onClick={restart}
          style={{ backgroundColor: cfg.accent }}
          className="min-h-[52px] px-7 py-3 rounded-2xl text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:opacity-95 active:scale-95 transition-transform cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Rejouer
        </button>
      </div>
    );
  }

  // MODE 1: SORTING GAME
  if (cfg.mode === 'sort' && cfg.items) {
    const item = cfg.items[step] ?? cfg.items[0];
    const pick = (bucket: 'good' | 'bad') => {
      if (solved) return;
      if (bucket === item.bucket) {
        setSolved(true);
      } else {
        setShakeKey(bucket);
        setTimeout(() => setShakeKey(null), 450);
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-[#6B5A4E]">
              Carte {step + 1} sur {totalSteps} · {cfg.title}
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
              {cfg.instruction}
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

        <div className="bg-[#172554] border-2 border-[#334155] rounded-3xl p-7 text-center">
          <p className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug text-balance">
            {item.text}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(['good', 'bad'] as const).map((bucket) => {
            const isShaking = shakeKey === bucket;
            const isCorrectPick = solved && item.bucket === bucket;
            const label = bucket === 'good' ? cfg.goodLabel : cfg.badLabel;
            return (
              <motion.button
                key={bucket}
                type="button"
                onClick={() => pick(bucket)}
                animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                whileTap={!solved ? { scale: 0.97 } : undefined}
                className={`min-h-[84px] rounded-2xl p-5 border-2 font-display font-bold text-lg transition-colors cursor-pointer ${
                  isCorrectPick
                    ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                    : bucket === 'good'
                      ? 'bg-[#FFFBEB] border-[#FDE68A] hover:border-[#D97706] text-[#2B2520]'
                      : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#475569] text-[#2B2520]'
                }`}
              >
                {label}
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
              <span>{item.feedback}</span>
            </div>
            <button
              type="button"
              onClick={next}
              className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] cursor-pointer"
            >
              {step + 1 < totalSteps ? 'Suivant' : 'Terminer'}
            </button>
          </motion.div>
        )}
      </div>
    );
  }

  // MODE 2: COMPASS EMOTION MATCHER
  if (cfg.mode === 'compass' && cfg.compassRounds) {
    const round = cfg.compassRounds[step] ?? cfg.compassRounds[0];
    const pick = (choice: string) => {
      if (solved) return;
      if (choice === round.emotion) {
        setSolved(true);
      } else {
        setShakeKey(choice);
        setTimeout(() => setShakeKey(null), 450);
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-[#6B5A4E]">
              Escale {step + 1} sur {totalSteps} · {cfg.title}
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
              {cfg.instruction}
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

        <div className="bg-[#172554] border-2 border-[#334155] rounded-3xl p-7 text-center">
          <p className="font-display font-bold text-xl sm:text-2xl text-white leading-relaxed text-balance">
            {round.situation}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {round.choices.map((choice) => {
            const isShaking = shakeKey === choice;
            const isCorrectPick = solved && choice === round.emotion;
            return (
              <motion.button
                key={choice}
                type="button"
                onClick={() => pick(choice)}
                animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                whileTap={!solved ? { scale: 0.96 } : undefined}
                className={`min-h-[78px] rounded-2xl p-4 border-2 font-display font-bold text-xl transition-colors cursor-pointer ${
                  isCorrectPick
                    ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                    : 'bg-white border-[#E6D5B8] hover:border-[#3B5BDB] text-[#2B2520]'
                }`}
              >
                {choice}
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
              <span>Bravo ! La boussole s’allume sur : {round.emotion} !</span>
            </div>
            <button
              type="button"
              onClick={next}
              className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] cursor-pointer"
            >
              {step + 1 < totalSteps ? 'Suivant' : 'Terminer'}
            </button>
          </motion.div>
        )}
      </div>
    );
  }

  // MODE 3: ADDITION UP TO 10 FOR GRANDE SECTION
  const round = cfg.mathRounds?.[step] ?? { left: 3, right: 2, story: '' };
  const answer = round.left + round.right;
  const candidateNumbers = Array.from(
    new Set([Math.max(1, answer - 1), answer, Math.min(10, answer + 1), Math.max(2, answer - 2)])
  )
    .slice(0, 4)
    .sort((a, b) => a - b);

  const pickNum = (n: number) => {
    if (solved) return;
    if (n === answer) {
      setSolved(true);
    } else {
      setShakeKey(String(n));
      setTimeout(() => setShakeKey(null), 450);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Calcul {step + 1} sur {totalSteps} · {cfg.title}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            {round.story}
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

      {/* Visual Counting Box */}
      <div className="bg-[#172554] border-2 border-[#334155] rounded-3xl p-6 flex flex-wrap items-center justify-center gap-6">
        <div className="flex flex-wrap items-center justify-center gap-2 bg-[#1E3A8A] rounded-2xl px-4 py-3 border border-[#38BDF8]/40">
          {Array.from({ length: round.left }).map((_, i) => (
            <Star key={`l-${i}`} className="w-8 h-8 text-[#38BDF8] fill-[#38BDF8]" />
          ))}
        </div>
        <span className="text-3xl font-display font-extrabold text-white">+</span>
        <div className="flex flex-wrap items-center justify-center gap-2 bg-[#1E3A8A] rounded-2xl px-4 py-3 border border-[#FACC15]/40">
          {Array.from({ length: round.right }).map((_, i) => (
            <Star key={`r-${i}`} className="w-8 h-8 text-[#FACC15] fill-[#FACC15]" />
          ))}
        </div>
        <span className="text-3xl font-display font-extrabold text-white">=</span>
        <div className="min-w-[64px] h-16 rounded-2xl bg-white/15 border-2 border-white/40 flex items-center justify-center text-3xl font-display font-extrabold text-[#FEF08A] tabular-nums">
          {solved ? answer : '?'}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {candidateNumbers.map((num) => {
          const isShaking = shakeKey === String(num);
          const isChosen = solved && num === answer;
          return (
            <motion.button
              key={num}
              type="button"
              onClick={() => pickNum(num)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.95 } : undefined}
              className={`min-h-[76px] rounded-2xl border-2 font-display font-extrabold text-3xl tabular-nums transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#0284C7] text-[#2B2520]'
              }`}
            >
              {num}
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
            <span>
              Bravo ! {round.left} + {round.right} = {answer} !
            </span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] cursor-pointer"
          >
            {step + 1 < totalSteps ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
