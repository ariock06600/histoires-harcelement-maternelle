import React, { useState, useEffect } from 'react';
import {
  Palette,
  Heart,
  Hash,
  BookOpen,
  Hand,
  Footprints,
  Feather,
  Sparkles,
  Trees,
  Crown,
  CircleDot,
  ShieldCheck,
  MessageCircle,
  Castle,
  Flame,
  Music,
  Shield,
  Copy,
  Wind,
  Divide,
  Compass,
  Eye,
  CloudRain,
  Award,
  Waves,
  Gift,
  Rocket,
  Star,
  Scale,
} from 'lucide-react';
import { BOOKS } from '../../data/books';
import { AgeSection, BookId, GameId, SpaceBookId } from '../../types';
import { ColorTrainGame } from './ColorTrainGame';
import { EmotionsGame } from './EmotionsGame';
import { CountingWagonsGame } from './CountingWagonsGame';
import { StopOrPlayGame } from './StopOrPlayGame';
import { TickleEmotionsGame } from './TickleEmotionsGame';
import { CountingBallsGame } from './CountingBallsGame';
import { SamiShoesGame } from './SamiShoesGame';
import { SamiEmotionsGame } from './SamiEmotionsGame';
import { CountingShoesGame } from './CountingShoesGame';
import { PebbleOrFeatherGame } from './PebbleOrFeatherGame';
import { LouEmotionsGame } from './LouEmotionsGame';
import { CountingCubesGame } from './CountingCubesGame';
import { GentleHandsGame } from './GentleHandsGame';
import { MilaHandsEmotionsGame } from './MilaHandsEmotionsGame';
import { CountingDinosGame } from './CountingDinosGame';
import { HideAndSeekGame } from './HideAndSeekGame';
import { ForestEmotionsGame } from './ForestEmotionsGame';
import { CountingStonesGame } from './CountingStonesGame';
import { TreasurePathGame } from './TreasurePathGame';
import { HedgehogEmotionsGame } from './HedgehogEmotionsGame';
import { CountingCrownsGame } from './CountingCrownsGame';
import { SortBallsGame } from './SortBallsGame';
import { SlideEmotionsGame } from './SlideEmotionsGame';
import { CountingBallsCrateGame } from './CountingBallsCrateGame';
import { AskAdultGame } from './AskAdultGame';
import { RabbitEmotionsGame } from './RabbitEmotionsGame';
import { CountingPuzzlePiecesGame } from './CountingPuzzlePiecesGame';
import { TalkingStickTurnGame } from './TalkingStickTurnGame';
import { MoleEmotionsGame } from './MoleEmotionsGame';
import { CountingStarsGame } from './CountingStarsGame';
import { RepairCastleGame } from './RepairCastleGame';
import { GastonEmotionsGame } from './GastonEmotionsGame';
import { CountingBricksGame } from './CountingBricksGame';
import { PetitWarriorActivityGame } from './PetitWarriorActivityGame';
import { PetitWarriorEmotionsGame } from './PetitWarriorEmotionsGame';
import { WarriorDrumCountGame } from './WarriorDrumCountGame';
import { WarriorShieldPairsGame } from './WarriorShieldPairsGame';
import { WarriorAppleShareGame } from './WarriorAppleShareGame';
import { WarriorShadowMatchGame } from './WarriorShadowMatchGame';
import { WarriorIndoorSortGame } from './WarriorIndoorSortGame';
import { WarriorBridgeOrderGame } from './WarriorBridgeOrderGame';
import { WarriorCalmBreathGame } from './WarriorCalmBreathGame';
import { WarriorComfortMatchGame } from './WarriorComfortMatchGame';
import { WarriorFireflyCountGame } from './WarriorFireflyCountGame';
import { WarriorThankYouPebblesGame } from './WarriorThankYouPebblesGame';
import { SpaceStoryActivityGame } from './SpaceStoryActivityGame';
import { SpaceEmotionsGame } from './SpaceEmotionsGame';
import { SpaceChallengeGame } from './SpaceChallengeGame';

interface GamesHubProps {
  bookId: BookId;
  onSelectBook: (bookId: BookId) => void;
  onBackToStory: () => void;
}

const BOOK_GAMES: Record<
  BookId,
  { id: GameId; title: string; subtitle: string; icon: React.ReactNode; color: string }[]
> = {
  'train-rouge': [
    {
      id: 'game1',
      title: 'Les Couleurs',
      subtitle: 'Accroche le bon wagon',
      icon: <Palette className="w-6 h-6" />,
      color: '#F5B82E',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Comprendre Léo et Mia',
      icon: <Heart className="w-6 h-6" />,
      color: '#D93829',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Accroche les wagons',
      icon: <Hash className="w-6 h-6" />,
      color: '#2B6CB0',
    },
  ],
  'chatouilleur-fou': [
    {
      id: 'game1',
      title: 'Oui ou Stop ?',
      subtitle: 'Écouter ses amis',
      icon: <Hand className="w-6 h-6" />,
      color: '#D93829',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Noé et Zoé',
      icon: <Heart className="w-6 h-6" />,
      color: '#E07A2F',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Remplis le panier',
      icon: <Hash className="w-6 h-6" />,
      color: '#2F855A',
    },
  ],
  'chaussures-sami': [
    {
      id: 'game1',
      title: 'Paires Rigolotes',
      subtitle: 'Chaussures et dinos',
      icon: <Footprints className="w-6 h-6" />,
      color: '#2B6CB0',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Sami et Tom',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Trouve l’étagère',
      icon: <Hash className="w-6 h-6" />,
      color: '#F5B82E',
    },
  ],
  'cailloux-lou': [
    {
      id: 'game1',
      title: 'Caillou ou Plume ?',
      subtitle: 'Les mots doux',
      icon: <Feather className="w-6 h-6" />,
      color: '#7C3AED',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Lou et Nina',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Empile la tour',
      icon: <Hash className="w-6 h-6" />,
      color: '#D93829',
    },
  ],
  'mains-mila': [
    {
      id: 'game1',
      title: 'Mains Douces',
      subtitle: 'Doux ou brusque ?',
      icon: <Sparkles className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Mila et Jules',
      icon: <Heart className="w-6 h-6" />,
      color: '#D93829',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Dinos sous les feuilles',
      icon: <Hash className="w-6 h-6" />,
      color: '#2B6CB0',
    },
  ],
  'petit-ours-ami': [
    {
      id: 'game1',
      title: 'Cache-cache',
      subtitle: 'Trouve Gaspard et Lila',
      icon: <Trees className="w-6 h-6" />,
      color: '#D97724',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Gaspard et Lila',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Saute dans l’ordre',
      icon: <Hash className="w-6 h-6" />,
      color: '#E09F1F',
    },
  ],
  'herisson-tresor': [
    {
      id: 'game1',
      title: 'Le Trésor',
      subtitle: 'Chasse au trésor de Pipou',
      icon: <Crown className="w-6 h-6" />,
      color: '#B45309',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Toutes les émotions de Pipou',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Complète le coffre',
      icon: <Hash className="w-6 h-6" />,
      color: '#D97724',
    },
  ],
  'pont-noa-theo': [
    {
      id: 'game1',
      title: 'Balles jaunes & bleues',
      subtitle: 'Remets les balles',
      icon: <CircleDot className="w-6 h-6" />,
      color: '#0F766E',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Noa et Théo',
      icon: <Heart className="w-6 h-6" />,
      color: '#E05A47',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Glisse sur le toboggan',
      icon: <Hash className="w-6 h-6" />,
      color: '#3B82C4',
    },
  ],
  'secret-petit-lapin': [
    {
      id: 'game1',
      title: 'Demander de l’aide',
      subtitle: 'Trouver un soutien',
      icon: <ShieldCheck className="w-6 h-6" />,
      color: '#BE185D',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit Lapin',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Pose les pièces',
      icon: <Hash className="w-6 h-6" />,
      color: '#E09F1F',
    },
  ],
  'baton-taupe': [
    {
      id: 'game1',
      title: 'Bâton de parole',
      subtitle: 'À qui le tour ?',
      icon: <MessageCircle className="w-6 h-6" />,
      color: '#5B21B6',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Paul, Lucas et Anaïs',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Relie les étoiles',
      icon: <Hash className="w-6 h-6" />,
      color: '#E09F1F',
    },
  ],
  'tour-gaston-chloe': [
    {
      id: 'game1',
      title: 'Réparer le château',
      subtitle: 'Demander pardon',
      icon: <Castle className="w-6 h-6" />,
      color: '#B91C1C',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Gaston et Chloé',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Ajoute ou enlève',
      icon: <Hash className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'petit-guerrier-joie': [
    {
      id: 'game1',
      title: 'La Fête du Village',
      subtitle: 'Partager la joie',
      icon: <Flame className="w-6 h-6" />,
      color: '#D97706',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier en joie',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Rythme du Tambour',
      subtitle: 'Tape 1 à 6 coups',
      icon: <Music className="w-6 h-6" />,
      color: '#B45309',
    },
  ],
  'petit-guerrier-tristesse': [
    {
      id: 'game1',
      title: 'Trouver du Réconfort',
      subtitle: 'Avec barde et chien',
      icon: <Shield className="w-6 h-6" />,
      color: '#2563EB',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier triste',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Paires dans l’herbe',
      subtitle: 'Jeu de mémoire',
      icon: <Copy className="w-6 h-6" />,
      color: '#1D4ED8',
    },
  ],
  'petit-guerrier-colere': [
    {
      id: 'game1',
      title: 'Souffler la Colère',
      subtitle: 'Comme le petit nuage',
      icon: <Wind className="w-6 h-6" />,
      color: '#DC2626',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier fâché',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Partage en Deux',
      subtitle: 'Parts égales de pommes',
      icon: <Divide className="w-6 h-6" />,
      color: '#B91C1C',
    },
  ],
  'petit-guerrier-peur': [
    {
      id: 'game1',
      title: 'Petit Courage',
      subtitle: 'Regarder de plus près',
      icon: <Compass className="w-6 h-6" />,
      color: '#0F766E',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier rassuré',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Mystère des Ombres',
      subtitle: 'Qui fait cette ombre ?',
      icon: <Eye className="w-6 h-6" />,
      color: '#0D9488',
    },
  ],
  'petit-guerrier-decu': [
    {
      id: 'game1',
      title: 'Le Plan B au Sec',
      subtitle: 'Trouver une idée',
      icon: <CloudRain className="w-6 h-6" />,
      color: '#475569',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier déçu',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Trier la Cabane',
      subtitle: 'Objets bien au sec',
      icon: <Sparkles className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'petit-guerrier-fier': [
    {
      id: 'game1',
      title: 'Le Pont Solide',
      subtitle: 'Persévérer et aider',
      icon: <Award className="w-6 h-6" />,
      color: '#B45309',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier fier',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Planches 1 à 6',
      subtitle: 'Dans le bon ordre',
      icon: <Hash className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'petit-guerrier-calme': [
    {
      id: 'game1',
      title: 'Coin Tranquille',
      subtitle: 'Près de la rivière',
      icon: <Waves className="w-6 h-6" />,
      color: '#0284C7',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier calme',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Souffle Doux',
      subtitle: '4 grandes respirations',
      icon: <Wind className="w-6 h-6" />,
      color: '#0369A1',
    },
  ],
  'petit-guerrier-tendresse': [
    {
      id: 'game1',
      title: 'Gestes Doux',
      subtitle: 'Prendre soin des amis',
      icon: <Heart className="w-6 h-6" />,
      color: '#DB2777',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Cœur tout tendre',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Cadeau Douceur',
      subtitle: 'Associer chaque ami',
      icon: <Gift className="w-6 h-6" />,
      color: '#BE185D',
    },
  ],
  'petit-guerrier-emerveille': [
    {
      id: 'game1',
      title: 'Yeux Curieux',
      subtitle: 'Trésors de la nature',
      icon: <Sparkles className="w-6 h-6" />,
      color: '#7C3AED',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Émerveillement',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Danse des Lucioles',
      subtitle: 'Allumer et compter',
      icon: <Hash className="w-6 h-6" />,
      color: '#6D28D9',
    },
  ],
  'petit-guerrier-reconnaissant': [
    {
      id: 'game1',
      title: 'La Gratitude',
      subtitle: 'Dire un beau merci',
      icon: <Gift className="w-6 h-6" />,
      color: '#15803D',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit-Guerrier merci',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Cailloux Merci',
      subtitle: 'Additionner les cœurs',
      icon: <Hash className="w-6 h-6" />,
      color: '#166534',
    },
  ],
  'espace-emotions': [
    {
      id: 'game1',
      title: 'Mission Émotions',
      subtitle: 'Comprendre et en parler',
      icon: <Compass className="w-6 h-6" />,
      color: '#3B5BDB',
    },
    {
      id: 'game2',
      title: 'Cœur de Solal',
      subtitle: 'Reconnaître ses émotions',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'La Boussole',
      subtitle: 'Nommer chaque émotion',
      icon: <Star className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'espace-mots': [
    {
      id: 'game1',
      title: 'Pouvoir des Mots',
      subtitle: 'Maël et Lina',
      icon: <MessageCircle className="w-6 h-6" />,
      color: '#7C3AED',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Mots doux ou piquants',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Étoile ou Météorite',
      subtitle: 'Trier les paroles',
      icon: <Star className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'espace-robot-empathie': [
    {
      id: 'game1',
      title: 'Mission Empathie',
      subtitle: 'Comprendre Bip-Bop',
      icon: <Rocket className="w-6 h-6" />,
      color: '#0284C7',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Nora et Bip-Bop',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Cristaux 1 à 10',
      subtitle: 'Additions sur la Lune',
      icon: <Hash className="w-6 h-6" />,
      color: '#0369A1',
    },
  ],
  'espace-differences': [
    {
      id: 'game1',
      title: 'Planète Prisma',
      subtitle: 'Différents et amis',
      icon: <Sparkles className="w-6 h-6" />,
      color: '#DB2777',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Maya et ses amis',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Accueil ou Rejet',
      subtitle: 'Trier les attitudes',
      icon: <Star className="w-6 h-6" />,
      color: '#7C3AED',
    },
  ],
  'espace-vrai-ami': [
    {
      id: 'game1',
      title: 'Vraie Amitié',
      subtitle: 'Timo et Éloa',
      icon: <Rocket className="w-6 h-6" />,
      color: '#0F766E',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Sur Planète Mystère',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Vrai Ami ou Pas ?',
      subtitle: 'Trier les gestes',
      icon: <Star className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'espace-dire-non': [
    {
      id: 'game1',
      title: 'Bouclier du Non',
      subtitle: 'Se protéger avec des mots',
      icon: <Shield className="w-6 h-6" />,
      color: '#DC2626',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Le courage de Yanis',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Charger le Bouclier',
      subtitle: 'Choisir les bons mots',
      icon: <ShieldCheck className="w-6 h-6" />,
      color: '#B91C1C',
    },
  ],
  'espace-demander-aide': [
    {
      id: 'game1',
      title: 'Demander de l’Aide',
      subtitle: 'Adultes de confiance',
      icon: <ShieldCheck className="w-6 h-6" />,
      color: '#4F46E5',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Inès et la Comète',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Bons ou Mauvais Secrets',
      subtitle: 'Savoir en parler',
      icon: <Star className="w-6 h-6" />,
      color: '#3730A3',
    },
  ],
  'espace-inclure': [
    {
      id: 'game1',
      title: 'Inviter Zuzu',
      subtitle: 'Ne laisser personne seul',
      icon: <Rocket className="w-6 h-6" />,
      color: '#EA580C',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Camille et Zuzu',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Équipe sur Mars',
      subtitle: 'Additions jusqu’à 10',
      icon: <Hash className="w-6 h-6" />,
      color: '#C2410C',
    },
  ],
  'espace-gentillesse': [
    {
      id: 'game1',
      title: 'Petits Gestes',
      subtitle: 'Aider et partager',
      icon: <Sparkles className="w-6 h-6" />,
      color: '#059669',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'La Station Nova',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Allumer la Station',
      subtitle: 'Trier les gestes doux',
      icon: <Star className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
  'espace-regles': [
    {
      id: 'game1',
      title: 'Vivre-Ensemble',
      subtitle: 'Comprendre les règles',
      icon: <Scale className="w-6 h-6" />,
      color: '#1D4ED8',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'À la Base Étoile',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Les Règles d’Or',
      subtitle: 'Respecter la base',
      icon: <ShieldCheck className="w-6 h-6" />,
      color: '#1E40AF',
    },
  ],
};

const SHORT_BOOK_LABELS: Record<BookId, string> = {
  'train-rouge': 'Train Rouge',
  'chatouilleur-fou': 'Chatouilleur Fou',
  'chaussures-sami': 'Chaussures de Sami',
  'cailloux-lou': 'Cailloux de Lou',
  'mains-mila': 'Mains de Mila',
  'petit-ours-ami': 'Forêt de Gaspard',
  'herisson-tresor': 'Coffre de Pipou',
  'pont-noa-theo': 'Pont de Noa & Théo',
  'secret-petit-lapin': 'Petit Lapin',
  'baton-taupe': 'Bâton de parole',
  'tour-gaston-chloe': 'Tour de Gaston & Chloé',
  'petit-guerrier-joie': 'Joie',
  'petit-guerrier-tristesse': 'Triste',
  'petit-guerrier-colere': 'Colère',
  'petit-guerrier-peur': 'Peur',
  'petit-guerrier-decu': 'Déçu',
  'petit-guerrier-fier': 'Fier',
  'petit-guerrier-calme': 'Calme',
  'petit-guerrier-tendresse': 'Tendresse',
  'petit-guerrier-emerveille': 'Émerveillé',
  'petit-guerrier-reconnaissant': 'Reconnaissant',
  'espace-emotions': 'Boussole Émotions',
  'espace-mots': 'Mots-Étoiles',
  'espace-robot-empathie': 'Robot Bip-Bop',
  'espace-differences': 'Planète Prisma',
  'espace-vrai-ami': 'Vrai Ami',
  'espace-dire-non': 'Bouclier du Non',
  'espace-demander-aide': 'Secret Comète',
  'espace-inclure': 'Amis sur Mars',
  'espace-gentillesse': 'Petits Gestes',
  'espace-regles': 'Règles Base Étoile',
};

export function GamesHub({ bookId, onSelectBook, onBackToStory }: GamesHubProps) {
  const [activeGame, setActiveGame] = useState<GameId>('game1');
  const currentBookSection: AgeSection =
    BOOKS.find((b) => b.id === bookId)?.section ?? 'petite-section';
  const [activeSection, setActiveSection] = useState<AgeSection>(currentBookSection);

  useEffect(() => {
    setActiveGame('game1');
    setActiveSection(currentBookSection);
  }, [bookId, currentBookSection]);

  const handleSectionSwitch = (section: AgeSection) => {
    setActiveSection(section);
    const firstInSection = BOOKS.find((b) => b.section === section);
    if (firstInSection && currentBookSection !== section) {
      onSelectBook(firstInSection.id);
    }
  };

  const sectionBooks = BOOKS.filter((b) => b.section === activeSection);
  const tabs = BOOK_GAMES[bookId];

  return (
    <section className="max-w-5xl mx-auto space-y-6">
      {/* Section & Book Theme Selector inside Games Hub */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDE3D2] rounded-xl border border-[#DECBA8]">
            <button
              type="button"
              onClick={() => handleSectionSwitch('grande-section')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === 'grande-section'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Grande Section (5–6 ans)
            </button>
            <button
              type="button"
              onClick={() => handleSectionSwitch('moyenne-section')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === 'moyenne-section'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Moyenne Section (4–5 ans)
            </button>
            <button
              type="button"
              onClick={() => handleSectionSwitch('petite-section')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === 'petite-section'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Petite Section (3–4 ans)
            </button>
          </div>

          <button
            type="button"
            onClick={onBackToStory}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#2B6CB0] text-white font-display font-bold text-base flex items-center justify-center gap-2 hover:bg-[#235891] active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            Lire l’histoire
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EDE3D2] rounded-xl border border-[#DECBA8]">
          {sectionBooks.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => onSelectBook(book.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                bookId === book.id
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              {SHORT_BOOK_LABELS[book.id]}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Game Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tabs.map((tab) => {
          const isActive = activeGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveGame(tab.id)}
              className={`min-h-[68px] px-4 py-3 rounded-2xl border-2 flex items-center gap-3 text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#FFFDF9] border-[#2B2520] shadow-sm'
                  : 'bg-[#F5EFE3] border-[#E6D5B8] hover:bg-[#FFFDF9]'
              }`}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: tab.color }}
              >
                {tab.icon}
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-[#2B2520] truncate">
                  {tab.title}
                </div>
                <div className="text-xs text-[#6B5A4E] truncate">{tab.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active educational mini-game stage */}
      <div className="book-paper rounded-3xl border-2 border-[#E6D5B8] p-5 sm:p-7 shadow-sm">
        {bookId === 'train-rouge' && (
          <>
            {activeGame === 'game1' && <ColorTrainGame />}
            {activeGame === 'game2' && <EmotionsGame />}
            {activeGame === 'game3' && <CountingWagonsGame />}
          </>
        )}

        {bookId === 'chatouilleur-fou' && (
          <>
            {activeGame === 'game1' && <StopOrPlayGame />}
            {activeGame === 'game2' && <TickleEmotionsGame />}
            {activeGame === 'game3' && <CountingBallsGame />}
          </>
        )}

        {bookId === 'chaussures-sami' && (
          <>
            {activeGame === 'game1' && <SamiShoesGame />}
            {activeGame === 'game2' && <SamiEmotionsGame />}
            {activeGame === 'game3' && <CountingShoesGame />}
          </>
        )}

        {bookId === 'cailloux-lou' && (
          <>
            {activeGame === 'game1' && <PebbleOrFeatherGame />}
            {activeGame === 'game2' && <LouEmotionsGame />}
            {activeGame === 'game3' && <CountingCubesGame />}
          </>
        )}

        {bookId === 'mains-mila' && (
          <>
            {activeGame === 'game1' && <GentleHandsGame />}
            {activeGame === 'game2' && <MilaHandsEmotionsGame />}
            {activeGame === 'game3' && <CountingDinosGame />}
          </>
        )}

        {bookId === 'petit-ours-ami' && (
          <>
            {activeGame === 'game1' && <HideAndSeekGame />}
            {activeGame === 'game2' && <ForestEmotionsGame />}
            {activeGame === 'game3' && <CountingStonesGame />}
          </>
        )}

        {bookId === 'herisson-tresor' && (
          <>
            {activeGame === 'game1' && <TreasurePathGame />}
            {activeGame === 'game2' && <HedgehogEmotionsGame />}
            {activeGame === 'game3' && <CountingCrownsGame />}
          </>
        )}

        {bookId === 'pont-noa-theo' && (
          <>
            {activeGame === 'game1' && <SortBallsGame />}
            {activeGame === 'game2' && <SlideEmotionsGame />}
            {activeGame === 'game3' && <CountingBallsCrateGame />}
          </>
        )}

        {bookId === 'secret-petit-lapin' && (
          <>
            {activeGame === 'game1' && <AskAdultGame />}
            {activeGame === 'game2' && <RabbitEmotionsGame />}
            {activeGame === 'game3' && <CountingPuzzlePiecesGame />}
          </>
        )}

        {bookId === 'baton-taupe' && (
          <>
            {activeGame === 'game1' && <TalkingStickTurnGame />}
            {activeGame === 'game2' && <MoleEmotionsGame />}
            {activeGame === 'game3' && <CountingStarsGame />}
          </>
        )}

        {bookId === 'tour-gaston-chloe' && (
          <>
            {activeGame === 'game1' && <RepairCastleGame />}
            {activeGame === 'game2' && <GastonEmotionsGame />}
            {activeGame === 'game3' && <CountingBricksGame />}
          </>
        )}

        {bookId === 'petit-guerrier-joie' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="joie" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="joie" />}
            {activeGame === 'game3' && <WarriorDrumCountGame />}
          </>
        )}

        {bookId === 'petit-guerrier-tristesse' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="tristesse" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="tristesse" />}
            {activeGame === 'game3' && <WarriorShieldPairsGame />}
          </>
        )}

        {bookId === 'petit-guerrier-colere' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="colere" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="colere" />}
            {activeGame === 'game3' && <WarriorAppleShareGame />}
          </>
        )}

        {bookId === 'petit-guerrier-peur' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="peur" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="peur" />}
            {activeGame === 'game3' && <WarriorShadowMatchGame />}
          </>
        )}

        {bookId === 'petit-guerrier-decu' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="decu" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="decu" />}
            {activeGame === 'game3' && <WarriorIndoorSortGame />}
          </>
        )}

        {bookId === 'petit-guerrier-fier' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="fier" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="fier" />}
            {activeGame === 'game3' && <WarriorBridgeOrderGame />}
          </>
        )}

        {bookId === 'petit-guerrier-calme' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="calme" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="calme" />}
            {activeGame === 'game3' && <WarriorCalmBreathGame />}
          </>
        )}

        {bookId === 'petit-guerrier-tendresse' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="tendresse" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="tendresse" />}
            {activeGame === 'game3' && <WarriorComfortMatchGame />}
          </>
        )}

        {bookId === 'petit-guerrier-emerveille' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="emerveille" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="emerveille" />}
            {activeGame === 'game3' && <WarriorFireflyCountGame />}
          </>
        )}

        {bookId === 'petit-guerrier-reconnaissant' && (
          <>
            {activeGame === 'game1' && <PetitWarriorActivityGame emotion="reconnaissant" />}
            {activeGame === 'game2' && <PetitWarriorEmotionsGame emotion="reconnaissant" />}
            {activeGame === 'game3' && <WarriorThankYouPebblesGame />}
          </>
        )}

        {bookId.startsWith('espace-') && (
          <>
            {activeGame === 'game1' && <SpaceStoryActivityGame bookId={bookId as SpaceBookId} />}
            {activeGame === 'game2' && <SpaceEmotionsGame bookId={bookId as SpaceBookId} />}
            {activeGame === 'game3' && <SpaceChallengeGame bookId={bookId as SpaceBookId} />}
          </>
        )}
      </div>
    </section>
  );
}
