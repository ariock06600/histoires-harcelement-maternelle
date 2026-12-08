import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SpaceBookId, SpaceSceneKey } from '../../types';
import {
  AlienFriendCharacter,
  AstronautCharacter,
  AstronautMood,
  BaseRulesBoard,
  CommanderCharacter,
  CrystalGem,
  EmotionCompass,
  KindnessLantern,
  LittleRobotCharacter,
  LunarRover,
  NonShield,
  RobotMood,
  SpaceBackdrop,
  SpaceBackdropVariant,
  SpaceRocket,
  WordMeteorite,
  WordStar,
} from './SpaceAssets';
import { SpeechBubble } from './StoryAssets';

interface Props {
  sceneKey: SpaceSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

interface ActorSpec {
  type: 'astronaut' | 'robot' | 'commander' | 'alien';
  x: number;
  y: number;
  interactedX?: number;
  interactedY?: number;
  facing?: 'left' | 'right';
  scale?: number;
  mood?: AstronautMood;
  interactedMood?: AstronautMood;
  robotMood?: RobotMood;
  interactedRobotMood?: RobotMood;
  suitColor?: string;
  accentColor?: string;
  skinColor?: string;
  hairColor?: string;
  holding?: 'compass' | 'star' | 'meteor' | 'shield' | 'lantern' | 'crystal' | 'cookie' | 'tablet';
  role?: 'stella' | 'orion';
  alienKind?: 'round_coral' | 'tall_mint' | 'star_gold' | 'tiny_violet';
  alienMood?: 'happy' | 'sad';
  interactedAlienMood?: 'happy' | 'sad';
  robotColor?: string;
  lightOn?: boolean;
  interactedLightOn?: boolean;
  interactive?: boolean;
}

interface PropSpec {
  kind:
    | 'compass'
    | 'star'
    | 'meteor'
    | 'shield'
    | 'rocket'
    | 'lantern'
    | 'crystal'
    | 'rules'
    | 'rover'
    | 'planet_ball'
    | 'telescope';
  x: number;
  y: number;
  scale?: number;
  color?: string;
  label?: string;
  lit?: boolean;
  rulesChecked?: number;
  transformToStar?: boolean;
  interactive?: boolean;
}

interface SceneBlueprint {
  backdrop: SpaceBackdropVariant;
  bright?: boolean;
  interactedBright?: boolean;
  actors: ActorSpec[];
  props?: PropSpec[];
  bubble?: { x: number; y: number; text: string; tone?: 'loud' | 'gentle' | 'warm' };
  sparklesOnTap?: boolean;
  touchRing?: { cx: number; cy: number };
}

const SOLAL = { suitColor: '#3B5BDB', accentColor: '#F59E0B', skinColor: '#F4C7A1', hairColor: '#3E2723' };
const VIKTOR = { suitColor: '#DC2626', accentColor: '#94A3B8', skinColor: '#ECC19C', hairColor: '#1E293B' };
const MAEL = { suitColor: '#2563EB', accentColor: '#FACC15', skinColor: '#D99B72', hairColor: '#27272A' };
const LINA = { suitColor: '#7C3AED', accentColor: '#F472B6', skinColor: '#F6CFB0', hairColor: '#78350F' };
const NORA = { suitColor: '#0284C7', accentColor: '#38BDF8', skinColor: '#C68B59', hairColor: '#1F2937' };
const MAYA = { suitColor: '#DB2777', accentColor: '#FACC15', skinColor: '#F2C6A0', hairColor: '#451A03' };
const TIMO = { suitColor: '#0F766E', accentColor: '#F59E0B', skinColor: '#F4C7A1', hairColor: '#713F12' };
const MARCO = { suitColor: '#D97706', accentColor: '#EF4444', skinColor: '#E8B894', hairColor: '#1E293B' };
const ELOA = { suitColor: '#10B981', accentColor: '#38BDF8', skinColor: '#B97A57', hairColor: '#111827' };
const YANIS = { suitColor: '#DC2626', accentColor: '#FACC15', skinColor: '#D89F72', hairColor: '#1F2937' };
const HUGO = { suitColor: '#64748B', accentColor: '#F97316', skinColor: '#F4C7A1', hairColor: '#92400E' };
const INES = { suitColor: '#4F46E5', accentColor: '#F472B6', skinColor: '#ECC19C', hairColor: '#3B1E14' };
const CAMILLE = { suitColor: '#EA580C', accentColor: '#FACC15', skinColor: '#F3C7A3', hairColor: '#5C3A21' };
const SACHA = { suitColor: '#059669', accentColor: '#FDE047', skinColor: '#E5B48B', hairColor: '#292524' };
const LEA = { suitColor: '#DB2777', accentColor: '#38BDF8', skinColor: '#F7D2B5', hairColor: '#92400E' };
const TOM = { suitColor: '#1D4ED8', accentColor: '#FACC15', skinColor: '#F1C29B', hairColor: '#78350F' };

function getSceneBlueprint(sceneKey: SpaceSceneKey): SceneBlueprint {
  const [prefix, book, numStr] = sceneKey.split('_');
  void prefix;
  const page = Number(numStr);

  // =========================================================================
  // 1. SOLAL ET LA BOUSSOLE DES ÉMOTIONS
  // =========================================================================
  if (book === 'emotions') {
    switch (page) {
      case 1:
        return {
          backdrop: 'station_window',
          actors: [{ type: 'astronaut', ...SOLAL, x: 330, y: 240, interactedY: 222, mood: 'calm', interactedMood: 'happy', interactive: true }],
          props: [{ kind: 'star', x: 195, y: 120, scale: 0.55 }, { kind: 'star', x: 540, y: 112, scale: 0.5 }],
          bubble: { x: 400, y: 175, text: 'Que les étoiles sont belles !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'station_window',
          bright: false,
          actors: [{ type: 'astronaut', ...SOLAL, x: 335, y: 245, mood: 'surprised', interactedMood: 'sad', interactive: true }],
          props: [{ kind: 'meteor', x: 470, y: 190, scale: 0.85, interactive: true }],
          bubble: { x: 400, y: 165, text: 'Qu’est-ce que je ressens ?', tone: 'warm' },
        };
      case 3:
        return {
          backdrop: 'station_window',
          actors: [
            { type: 'astronaut', ...SOLAL, x: 215, y: 242, mood: 'surprised', interactedMood: 'happy', holding: 'compass' },
            { type: 'commander', role: 'stella', x: 485, y: 210, facing: 'left' },
          ],
          props: [{ kind: 'compass', x: 356, y: 230, scale: 1.05, color: '#FACC15', interactive: true }],
          bubble: { x: 400, y: 155, text: 'Nommer une émotion, c’est l’apprivoiser !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 4:
        return {
          backdrop: 'sun_planet',
          actors: [{ type: 'astronaut', ...SOLAL, x: 340, y: 240, interactedY: 165, mood: 'happy', interactedMood: 'proud', holding: 'compass', interactive: true }],
          props: [{ kind: 'rocket', x: 135, y: 225, scale: 0.9 }, { kind: 'compass', x: 550, y: 245, scale: 1, color: '#FACC15' }],
          bubble: { x: 400, y: 120, text: 'Youpi ! C’est la JOIE !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 5:
        return {
          backdrop: 'shadow_planet',
          bright: false,
          interactedBright: true,
          actors: [{ type: 'astronaut', ...SOLAL, x: 245, y: 245, mood: 'scared', interactedMood: 'surprised', holding: 'compass', interactive: true }],
          props: [{ kind: 'compass', x: 545, y: 255, scale: 1, color: '#10B981' }, { kind: 'star', x: 460, y: 315, scale: 0.85, interactive: true }],
          bubble: { x: 365, y: 175, text: 'C’est la PEUR… j’allume ma lampe !', tone: 'warm' },
        };
      case 6:
        return {
          backdrop: 'shadow_planet',
          bright: true,
          actors: [
            { type: 'astronaut', ...SOLAL, x: 255, y: 245, mood: 'calm', interactedMood: 'happy', holding: 'compass', interactive: true },
            { type: 'alien', alienKind: 'star_gold', x: 470, y: 278, alienMood: 'happy', scale: 0.9 },
          ],
          props: [{ kind: 'compass', x: 600, y: 240, scale: 0.9, color: '#38BDF8' }],
          bubble: { x: 380, y: 175, text: 'J’inspire, je souffle… c’est le CALME !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 7:
        return {
          backdrop: 'station_window',
          bright: false,
          actors: [
            { type: 'astronaut', ...SOLAL, x: 215, y: 250, mood: 'sad', interactedMood: 'crying' },
            { type: 'astronaut', ...VIKTOR, x: 465, y: 235, interactedX: 430, facing: 'left', mood: 'angry', interactive: true },
          ],
          bubble: { x: 465, y: 170, text: 'Haha ! Mini-astronaute !', tone: 'loud' },
        };
      case 8:
        return {
          backdrop: 'station_window',
          bright: false,
          actors: [{ type: 'astronaut', ...SOLAL, x: 265, y: 245, mood: 'crying', interactedMood: 'firm', holding: 'compass' }],
          props: [{ kind: 'compass', x: 455, y: 225, scale: 1.2, color: '#EF4444', interactive: true }],
          bubble: { x: 400, y: 160, text: 'Je suis TRISTE et en COLÈRE !', tone: 'warm' },
        };
      case 9:
        return {
          backdrop: 'station_window',
          actors: [
            { type: 'astronaut', ...SOLAL, x: 185, y: 245, interactedX: 335, mood: 'calm', interactedMood: 'firm', holding: 'compass', interactive: true },
            { type: 'commander', role: 'stella', x: 545, y: 210, facing: 'left' },
          ],
          bubble: { x: 395, y: 165, text: 'Je vais en parler à la commandante !', tone: 'gentle' },
        };
      case 10:
        return {
          backdrop: 'station_window',
          actors: [
            { type: 'astronaut', ...SOLAL, x: 245, y: 245, mood: 'sad', interactedMood: 'calm', holding: 'compass' },
            { type: 'commander', role: 'stella', x: 445, y: 212, interactedX: 410, facing: 'left', interactive: true },
          ],
          bubble: { x: 400, y: 150, text: 'Tu as bien fait de m’en parler, Solal !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'station_window',
          actors: [
            { type: 'astronaut', ...SOLAL, x: 165, y: 248, mood: 'calm', interactedMood: 'happy' },
            { type: 'commander', role: 'stella', x: 345, y: 210, facing: 'right', interactive: true },
            { type: 'astronaut', ...VIKTOR, x: 535, y: 240, facing: 'left', mood: 'surprised', interactedMood: 'sad' },
          ],
          bubble: { x: 410, y: 150, text: 'Les moqueries répétées, c’est STOP !', tone: 'gentle' },
        };
      case 12:
        return {
          backdrop: 'station_window',
          actors: [
            { type: 'astronaut', ...SOLAL, x: 245, y: 245, interactedY: 225, mood: 'happy', interactedMood: 'proud', holding: 'compass', interactive: true },
            { type: 'astronaut', ...VIKTOR, x: 465, y: 245, facing: 'left', mood: 'calm', interactedMood: 'happy' },
          ],
          bubble: { x: 400, y: 165, text: 'Pardon Solal ! — Je suis FIER de moi !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'station_window',
          actors: [
            { type: 'astronaut', ...SOLAL, x: 220, y: 242, interactedY: 224, mood: 'proud', holding: 'compass', interactive: true },
            { type: 'commander', role: 'stella', x: 350, y: 210, facing: 'right' },
            { type: 'robot', x: 515, y: 262, facing: 'left', robotMood: 'happy' },
          ],
          props: [{ kind: 'star', x: 150, y: 100, scale: 0.6 }, { kind: 'star', x: 575, y: 105, scale: 0.65 }],
          bubble: { x: 400, y: 145, text: 'Toutes mes émotions ont leur place !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 2. LES MOTS-ÉTOILES DU VAISSEAU LUMIÈRE
  // =========================================================================
  if (book === 'mots') {
    switch (page) {
      case 1:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 205, y: 242, mood: 'happy', interactive: true },
            { type: 'astronaut', ...LINA, x: 485, y: 242, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'star', x: 358, y: 195, scale: 0.85, interactive: true }],
          bubble: { x: 400, y: 145, text: 'Construisons notre satellite ensemble !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 225, y: 245, mood: 'surprised', interactedMood: 'sad' },
            { type: 'astronaut', ...LINA, x: 470, y: 245, facing: 'left', mood: 'surprised', interactedMood: 'angry' },
          ],
          props: [{ kind: 'crystal', x: 375, y: 315, scale: 1.1, color: '#38BDF8', interactive: true }],
          bubble: { x: 400, y: 165, text: 'Oh non ! L’antenne a glissé !', tone: 'warm' },
        };
      case 3:
        return {
          backdrop: 'spaceship_bridge',
          bright: false,
          actors: [
            { type: 'astronaut', ...MAEL, x: 205, y: 248, mood: 'sad', interactedMood: 'crying' },
            { type: 'astronaut', ...LINA, x: 485, y: 242, facing: 'left', mood: 'angry', holding: 'meteor' },
          ],
          props: [{ kind: 'meteor', x: 360, y: 205, scale: 1.05, interactive: true }],
          bubble: { x: 400, y: 150, text: 'Un mot-météorite qui blesse !', tone: 'loud' },
        };
      case 4:
        return {
          backdrop: 'spaceship_bridge',
          bright: false,
          actors: [
            { type: 'astronaut', ...MAEL, x: 205, y: 242, mood: 'angry', holding: 'meteor', interactive: true },
            { type: 'astronaut', ...LINA, x: 485, y: 242, facing: 'left', mood: 'angry', holding: 'meteor' },
          ],
          props: [{ kind: 'meteor', x: 325, y: 205, scale: 0.8 }, { kind: 'meteor', x: 415, y: 215, scale: 0.8 }],
          bubble: { x: 400, y: 150, text: 'Deux mots piquants qui font mal !', tone: 'loud' },
        };
      case 5:
        return {
          backdrop: 'spaceship_bridge',
          bright: false,
          actors: [
            { type: 'astronaut', ...MAEL, x: 175, y: 252, mood: 'sad', facing: 'left' },
            { type: 'astronaut', ...LINA, x: 515, y: 252, mood: 'crying', facing: 'right' },
          ],
          props: [{ kind: 'meteor', x: 358, y: 215, scale: 1.2, interactive: true }],
          bubble: { x: 400, y: 155, text: 'La cabine est toute lourde et triste…', tone: 'warm' },
        };
      case 6:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 165, y: 248, mood: 'sad', interactedMood: 'surprised' },
            { type: 'robot', x: 345, y: 262, robotMood: 'protective', interactive: true },
            { type: 'astronaut', ...LINA, x: 525, y: 248, facing: 'left', mood: 'sad', interactedMood: 'surprised' },
          ],
          props: [{ kind: 'meteor', x: 270, y: 185, scale: 0.65 }, { kind: 'star', x: 460, y: 175, scale: 0.7 }],
          bubble: { x: 400, y: 130, text: 'Les mots ont un vrai pouvoir !', tone: 'gentle' },
        };
      case 7:
        return {
          backdrop: 'spaceship_bridge',
          bright: false,
          actors: [
            { type: 'astronaut', ...MAEL, x: 215, y: 248, mood: 'crying', interactedMood: 'sad', interactive: true },
            { type: 'astronaut', ...LINA, x: 470, y: 248, facing: 'left', mood: 'crying', interactedMood: 'sad' },
          ],
          props: [{ kind: 'meteor', x: 360, y: 225, scale: 0.9 }],
          bubble: { x: 400, y: 160, text: 'Les mots méchants blessent le cœur.', tone: 'warm' },
        };
      case 8:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 185, y: 245, mood: 'calm', interactedMood: 'happy' },
            { type: 'robot', x: 348, y: 262, robotMood: 'happy' },
            { type: 'astronaut', ...LINA, x: 505, y: 245, facing: 'left', mood: 'calm', interactedMood: 'happy' },
          ],
          props: [{ kind: 'star', x: 358, y: 165, scale: 1.05, label: 'DOUX', interactive: true }],
          bubble: { x: 400, y: 120, text: 'Les mots gentils réchauffent le cœur !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 9:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 215, y: 245, mood: 'sad', interactedMood: 'happy' },
            { type: 'astronaut', ...LINA, x: 475, y: 242, interactedX: 415, facing: 'left', mood: 'calm', interactedMood: 'happy', holding: 'star', interactive: true },
          ],
          props: [{ kind: 'meteor', x: 355, y: 195, scale: 0.85, transformToStar: true }],
          bubble: { x: 400, y: 145, text: 'Pardon Maël, tu n’es pas nul !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 225, y: 242, interactedX: 285, mood: 'calm', interactedMood: 'happy', holding: 'star', interactive: true },
            { type: 'astronaut', ...LINA, x: 455, y: 242, facing: 'left', mood: 'happy', holding: 'star' },
          ],
          bubble: { x: 400, y: 150, text: 'Pardon Lina ! On répare ensemble ?', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 220, y: 242, mood: 'happy' },
            { type: 'astronaut', ...LINA, x: 465, y: 242, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'crystal', x: 375, y: 295, scale: 1.15, color: '#FACC15', interactive: true }],
          bubble: { x: 400, y: 160, text: 'Tu vas y arriver, super équipe !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 205, y: 240, interactedY: 224, mood: 'proud' },
            { type: 'astronaut', ...LINA, x: 485, y: 240, interactedY: 224, facing: 'left', mood: 'proud' },
          ],
          props: [{ kind: 'star', x: 356, y: 205, scale: 1.15, label: 'BRAVO', interactive: true }],
          bubble: { x: 400, y: 140, text: 'Merci de m’avoir aidé !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'spaceship_bridge',
          actors: [
            { type: 'astronaut', ...MAEL, x: 185, y: 240, mood: 'proud', holding: 'star', interactive: true },
            { type: 'robot', x: 348, y: 262, robotMood: 'happy' },
            { type: 'astronaut', ...LINA, x: 505, y: 240, facing: 'left', mood: 'proud', holding: 'star' },
          ],
          props: [{ kind: 'star', x: 270, y: 120, scale: 0.65 }, { kind: 'star', x: 455, y: 120, scale: 0.65 }],
          bubble: { x: 400, y: 155, text: 'Choisissons les mots qui font du bien !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 3. BIP-BOP SUR LA BASE LUNAIRE (EMPATHIE)
  // =========================================================================
  if (book === 'robot') {
    switch (page) {
      case 1:
        return {
          backdrop: 'lunar_base',
          actors: [{ type: 'robot', x: 345, y: 275, interactedY: 260, robotMood: 'happy', lightOn: true, interactive: true }],
          bubble: { x: 400, y: 195, text: 'Bip-bop ! Bonjour la Lune !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 185, y: 282, interactedX: 255, robotMood: 'happy', interactive: true },
            { type: 'astronaut', ...NORA, x: 445, y: 248, facing: 'left', mood: 'happy' },
            { type: 'astronaut', ...MARCO, x: 555, y: 248, facing: 'left', mood: 'happy' },
          ],
          bubble: { x: 285, y: 205, text: 'Je peux jouer avec vous ?', tone: 'warm' },
        };
      case 3:
        return {
          backdrop: 'lunar_base',
          bright: false,
          actors: [
            { type: 'robot', x: 185, y: 286, robotMood: 'sad', lightOn: false },
            { type: 'astronaut', ...MARCO, x: 445, y: 248, interactedX: 485, facing: 'right', mood: 'angry', interactive: true },
            { type: 'astronaut', ...NORA, x: 560, y: 248, facing: 'left', mood: 'surprised' },
          ],
          bubble: { x: 485, y: 180, text: 'Non, tu es trop lent !', tone: 'loud' },
        };
      case 4:
        return {
          backdrop: 'lunar_base',
          bright: false,
          actors: [{ type: 'robot', x: 260, y: 285, robotMood: 'lonely', interactedRobotMood: 'sad', lightOn: false, interactive: true }],
          bubble: { x: 340, y: 215, text: 'Bip… je suis tout seul…', tone: 'warm' },
        };
      case 5:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 185, y: 288, robotMood: 'lonely', lightOn: false },
            { type: 'astronaut', ...NORA, x: 515, y: 248, interactedX: 465, facing: 'left', mood: 'sad', interactive: true },
          ],
          bubble: { x: 500, y: 180, text: 'Oh… Bip-Bop a l’air si triste…', tone: 'warm' },
        };
      case 6:
        return {
          backdrop: 'lunar_base',
          actors: [{ type: 'astronaut', ...NORA, x: 340, y: 245, mood: 'calm', interactedMood: 'calm', interactive: true }],
          props: [{ kind: 'star', x: 475, y: 175, scale: 0.75 }],
          bubble: { x: 400, y: 165, text: 'Si c’était moi toute seule… j’aurais mal au cœur !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 7:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 245, y: 282, robotMood: 'sad', interactedRobotMood: 'sad', lightOn: false, interactedLightOn: true },
            { type: 'astronaut', ...NORA, x: 465, y: 248, interactedX: 365, facing: 'left', mood: 'calm', interactedMood: 'calm', interactive: true },
          ],
          bubble: { x: 390, y: 180, text: 'Ça t’a fait de la peine, Bip-Bop ?', tone: 'gentle' },
        };
      case 8:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 280, y: 278, robotMood: 'sad', interactedRobotMood: 'sad', lightOn: true, interactive: true },
            { type: 'astronaut', ...NORA, x: 425, y: 248, facing: 'left', mood: 'calm' },
          ],
          bubble: { x: 385, y: 185, text: 'Oui, être exclu me rend triste !', tone: 'warm' },
        };
      case 9:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 265, y: 276, interactedY: 256, robotMood: 'happy', lightOn: true, interactive: true },
            { type: 'astronaut', ...NORA, x: 430, y: 246, facing: 'left', mood: 'proud' },
          ],
          props: [{ kind: 'star', x: 365, y: 190, scale: 0.75 }],
          bubble: { x: 400, y: 155, text: 'Ton phare bleu est un super talent !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 185, y: 280, robotMood: 'happy', lightOn: true },
            { type: 'astronaut', ...NORA, x: 315, y: 248, mood: 'firm', interactedMood: 'happy', interactive: true },
            { type: 'astronaut', ...MARCO, x: 515, y: 248, facing: 'left', mood: 'surprised', interactedMood: 'calm' },
          ],
          bubble: { x: 400, y: 175, text: 'Mettons-nous à la place de Bip-Bop !', tone: 'gentle' },
        };
      case 11:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 235, y: 278, robotMood: 'happy', lightOn: true },
            { type: 'astronaut', ...MARCO, x: 455, y: 248, interactedX: 395, facing: 'left', mood: 'calm', interactedMood: 'happy', interactive: true },
          ],
          bubble: { x: 400, y: 175, text: 'Pardon Bip-Bop ! Tu guides notre équipe ?', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'robot', x: 220, y: 278, robotMood: 'proud', lightOn: true, interactive: true },
            { type: 'astronaut', ...NORA, x: 385, y: 248, mood: 'proud', holding: 'crystal' },
            { type: 'astronaut', ...MARCO, x: 525, y: 248, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'crystal', x: 325, y: 340, color: '#38BDF8', scale: 0.8 }, { kind: 'crystal', x: 645, y: 335, color: '#FACC15', scale: 0.8 }],
          bubble: { x: 400, y: 165, text: 'Bravo Bip-Bop, on a trouvé les cristaux !', tone: 'warm' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'lunar_base',
          actors: [
            { type: 'astronaut', ...NORA, x: 195, y: 248, mood: 'proud' },
            { type: 'robot', x: 348, y: 276, interactedY: 258, robotMood: 'happy', lightOn: true, interactive: true },
            { type: 'astronaut', ...MARCO, x: 495, y: 248, facing: 'left', mood: 'happy' },
          ],
          bubble: { x: 400, y: 165, text: 'Se mettre à la place de l’autre, quelle magie !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 4. LES AMIS DE LA PLANÈTE PRISMA (DIFFÉRENCES)
  // =========================================================================
  if (book === 'diff') {
    switch (page) {
      case 1:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 215, y: 276, alienMood: 'happy', interactive: true },
            { type: 'alien', alienKind: 'star_gold', x: 465, y: 278, alienMood: 'happy' },
          ],
          props: [{ kind: 'crystal', x: 372, y: 315, color: '#F472B6', scale: 1 }],
          bubble: { x: 400, y: 190, text: 'Bienvenue sur la Planète Prisma !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 135, y: 280, interactedY: 262, alienMood: 'happy', interactive: true },
            { type: 'alien', alienKind: 'tall_mint', x: 285, y: 242, alienMood: 'happy' },
            { type: 'alien', alienKind: 'star_gold', x: 435, y: 280, alienMood: 'happy' },
            { type: 'alien', alienKind: 'tiny_violet', x: 585, y: 304, alienMood: 'happy' },
          ],
          bubble: { x: 400, y: 175, text: 'Tous différents, tous extraordinaires !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 3:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'astronaut', ...MAYA, x: 315, y: 252, mood: 'happy' },
            { type: 'astronaut', ...TOM, x: 455, y: 252, facing: 'left', mood: 'surprised' },
          ],
          props: [{ kind: 'rocket', x: 145, y: 215, scale: 1, interactive: true }],
          bubble: { x: 400, y: 180, text: 'Bonjour Planète Prisma !', tone: 'warm' },
        };
      case 4:
        return {
          backdrop: 'prisma_planet',
          bright: false,
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 145, y: 282, alienMood: 'sad' },
            { type: 'alien', alienKind: 'tall_mint', x: 260, y: 245, alienMood: 'sad' },
            { type: 'astronaut', ...TOM, x: 475, y: 250, interactedX: 520, facing: 'left', mood: 'angry', interactive: true },
            { type: 'astronaut', ...MAYA, x: 585, y: 250, facing: 'left', mood: 'surprised' },
          ],
          bubble: { x: 495, y: 175, text: 'Ils sont trop différents !', tone: 'loud' },
        };
      case 5:
        return {
          backdrop: 'prisma_planet',
          bright: false,
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 185, y: 282, alienMood: 'sad', interactive: true },
            { type: 'alien', alienKind: 'tiny_violet', x: 310, y: 306, alienMood: 'sad' },
            { type: 'astronaut', ...TOM, x: 545, y: 252, facing: 'right', mood: 'sad' },
          ],
          bubble: { x: 285, y: 205, text: 'On aimerait tellement être amis…', tone: 'warm' },
        };
      case 6:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 185, y: 280, alienMood: 'happy' },
            { type: 'alien', alienKind: 'tiny_violet', x: 295, y: 304, alienMood: 'happy' },
            { type: 'astronaut', ...MAYA, x: 505, y: 250, interactedX: 395, facing: 'left', mood: 'happy', interactive: true },
          ],
          bubble: { x: 400, y: 175, text: 'Bonjour ! Je m’appelle Maya !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 7:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 225, y: 278, interactedY: 260, alienMood: 'happy', interactive: true },
            { type: 'astronaut', ...MAYA, x: 375, y: 250, facing: 'left', mood: 'happy' },
            { type: 'alien', alienKind: 'tiny_violet', x: 520, y: 304, alienMood: 'happy' },
          ],
          bubble: { x: 360, y: 175, text: 'Plim-plom ! On se comprend avec le cœur !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 8:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'astronaut', ...TOM, x: 255, y: 252, mood: 'surprised' },
            { type: 'astronaut', ...MAYA, x: 385, y: 252, mood: 'surprised' },
          ],
          props: [{ kind: 'planet_ball', x: 555, y: 165, scale: 1, interactive: true }],
          bubble: { x: 410, y: 145, text: 'Oh non ! Le ballon est trop haut !', tone: 'warm' },
        };
      case 9:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'alien', alienKind: 'tall_mint', x: 245, y: 238, interactedY: 222, alienMood: 'happy', interactive: true },
            { type: 'alien', alienKind: 'tiny_violet', x: 475, y: 304, alienMood: 'happy' },
          ],
          props: [{ kind: 'planet_ball', x: 355, y: 235, scale: 0.9 }],
          bubble: { x: 400, y: 165, text: 'Grand ou petit, chacun a un super talent !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'astronaut', ...TOM, x: 235, y: 250, interactedX: 285, mood: 'calm', interactedMood: 'happy', interactive: true },
            { type: 'alien', alienKind: 'tall_mint', x: 435, y: 242, alienMood: 'happy' },
            { type: 'alien', alienKind: 'round_coral', x: 555, y: 280, alienMood: 'happy' },
          ],
          bubble: { x: 400, y: 170, text: 'Pardon ! Vos différences sont géniales !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'astronaut', ...MAYA, x: 165, y: 250, interactedY: 232, mood: 'proud', interactive: true },
            { type: 'alien', alienKind: 'round_coral', x: 300, y: 280, interactedY: 262, alienMood: 'happy' },
            { type: 'alien', alienKind: 'star_gold', x: 430, y: 280, interactedY: 262, alienMood: 'happy' },
            { type: 'astronaut', ...TOM, x: 560, y: 250, interactedY: 232, facing: 'left', mood: 'happy' },
          ],
          bubble: { x: 400, y: 160, text: 'Vive la ronde arc-en-ciel !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'astronaut', ...MAYA, x: 260, y: 250, mood: 'proud' },
            { type: 'alien', alienKind: 'tiny_violet', x: 430, y: 304, alienMood: 'happy' },
          ],
          props: [{ kind: 'star', x: 355, y: 155, scale: 1.05, label: 'AMIS', interactive: true }],
          bubble: { x: 400, y: 115, text: 'Ensemble, on forme un arc-en-ciel !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'prisma_planet',
          actors: [
            { type: 'alien', alienKind: 'round_coral', x: 135, y: 280, alienMood: 'happy' },
            { type: 'astronaut', ...MAYA, x: 265, y: 250, interactedY: 234, mood: 'proud', interactive: true },
            { type: 'astronaut', ...TOM, x: 415, y: 250, facing: 'left', mood: 'proud' },
            { type: 'alien', alienKind: 'tall_mint', x: 565, y: 242, alienMood: 'happy' },
          ],
          bubble: { x: 400, y: 165, text: 'Très différents et meilleurs amis !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 5. MISSION SUR LA PLANÈTE MYSTÈRE (VRAI AMI)
  // =========================================================================
  if (book === 'ami') {
    switch (page) {
      case 1:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 260, y: 252, mood: 'happy' },
            { type: 'astronaut', ...ELOA, x: 405, y: 252, mood: 'happy' },
            { type: 'astronaut', ...MARCO, x: 535, y: 252, facing: 'left', mood: 'proud' },
          ],
          props: [{ kind: 'rocket', x: 105, y: 210, scale: 0.9, interactive: true }],
          bubble: { x: 400, y: 175, text: 'Mission cristaux sur la Planète Mystère !', tone: 'warm' },
        };
      case 2:
        return {
          backdrop: 'mystery_planet',
          actors: [{ type: 'astronaut', ...TIMO, x: 335, y: 250, mood: 'happy', holding: 'tablet', interactive: true }],
          props: [{ kind: 'crystal', x: 200, y: 340, color: '#FACC15', scale: 0.8 }, { kind: 'crystal', x: 545, y: 335, color: '#38BDF8', scale: 0.8 }],
          bubble: { x: 400, y: 175, text: 'Trouvons les 3 cristaux de lumière !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 3:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...ELOA, x: 145, y: 256, mood: 'sad' },
            { type: 'astronaut', ...TIMO, x: 345, y: 250, mood: 'surprised' },
            { type: 'astronaut', ...MARCO, x: 485, y: 248, interactedX: 525, facing: 'left', mood: 'angry', interactive: true },
          ],
          bubble: { x: 460, y: 175, text: 'On laisse Éloa derrière !', tone: 'loud' },
        };
      case 4:
        return {
          backdrop: 'mystery_planet',
          bright: false,
          actors: [
            { type: 'astronaut', ...ELOA, x: 155, y: 256, mood: 'sad' },
            { type: 'astronaut', ...TIMO, x: 385, y: 252, facing: 'left', mood: 'sad', interactive: true },
            { type: 'astronaut', ...MARCO, x: 545, y: 250, mood: 'proud' },
          ],
          bubble: { x: 395, y: 175, text: 'Éloa est toute seule… ça me gêne.', tone: 'warm' },
        };
      case 5:
        return {
          backdrop: 'mystery_planet',
          bright: false,
          actors: [
            { type: 'astronaut', ...TIMO, x: 245, y: 254, mood: 'sad' },
            { type: 'astronaut', ...MARCO, x: 465, y: 248, facing: 'left', mood: 'angry', holding: 'crystal', interactive: true },
          ],
          bubble: { x: 465, y: 175, text: 'Non, je garde tout pour moi !', tone: 'loud' },
        };
      case 6:
        return {
          backdrop: 'mystery_planet',
          bright: false,
          actors: [
            { type: 'astronaut', ...TIMO, x: 335, y: 295, mood: 'scared', interactedMood: 'crying', interactive: true },
          ],
          bubble: { x: 400, y: 210, text: 'Aïe ! Ma botte est coincée !', tone: 'loud' },
        };
      case 7:
        return {
          backdrop: 'mystery_planet',
          bright: false,
          actors: [
            { type: 'astronaut', ...TIMO, x: 225, y: 295, mood: 'crying' },
            { type: 'astronaut', ...MARCO, x: 485, y: 248, interactedX: 595, facing: 'right', mood: 'angry', interactive: true },
          ],
          bubble: { x: 525, y: 175, text: 'Débrouille-toi, je veux gagner !', tone: 'loud' },
        };
      case 8:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 255, y: 288, interactedY: 252, mood: 'sad', interactedMood: 'happy' },
            { type: 'astronaut', ...ELOA, x: 465, y: 252, interactedX: 390, facing: 'left', mood: 'happy', interactive: true },
          ],
          bubble: { x: 400, y: 175, text: 'Tiens ma main Timo, je suis là !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 9:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 245, y: 250, mood: 'calm', interactedMood: 'happy' },
            { type: 'astronaut', ...ELOA, x: 445, y: 250, facing: 'left', mood: 'happy', interactive: true },
          ],
          bubble: { x: 400, y: 175, text: 'À deux, le chemin est bien plus facile !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 235, y: 250, mood: 'proud', interactive: true },
            { type: 'astronaut', ...ELOA, x: 455, y: 250, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'star', x: 358, y: 195, scale: 0.9, label: 'AMIS' }],
          bubble: { x: 400, y: 140, text: 'Un vrai ami aide et partage !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 205, y: 250, mood: 'proud', holding: 'crystal' },
            { type: 'astronaut', ...ELOA, x: 485, y: 250, facing: 'left', mood: 'proud', holding: 'crystal' },
          ],
          props: [
            { kind: 'crystal', x: 350, y: 315, color: '#FACC15', scale: 0.9, interactive: true },
            { kind: 'crystal', x: 405, y: 325, color: '#38BDF8', scale: 0.85 },
          ],
          bubble: { x: 400, y: 175, text: 'Youpi ! Les 3 cristaux lumineux !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 185, y: 250, mood: 'calm' },
            { type: 'astronaut', ...ELOA, x: 320, y: 250, mood: 'calm' },
            { type: 'astronaut', ...MARCO, x: 525, y: 252, interactedX: 465, facing: 'left', mood: 'sad', interactedMood: 'calm', interactive: true },
          ],
          bubble: { x: 450, y: 175, text: 'Pardon de vous avoir exclus…', tone: 'gentle' },
        };
      default:
        return {
          backdrop: 'mystery_planet',
          actors: [
            { type: 'astronaut', ...TIMO, x: 195, y: 250, interactedY: 234, mood: 'proud', interactive: true },
            { type: 'astronaut', ...ELOA, x: 340, y: 250, interactedY: 234, mood: 'proud' },
            { type: 'astronaut', ...MARCO, x: 485, y: 250, interactedY: 234, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'rocket', x: 640, y: 210, scale: 0.85 }],
          bubble: { x: 400, y: 165, text: 'Ensemble, c’est ça la vraie amitié !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 6. YANIS ET LE BOUCLIER DU « NON »
  // =========================================================================
  if (book === 'non') {
    switch (page) {
      case 1:
        return {
          backdrop: 'station_atelier',
          actors: [{ type: 'astronaut', ...YANIS, x: 335, y: 245, mood: 'happy', interactive: true }],
          props: [{ kind: 'rocket', x: 510, y: 255, scale: 0.7 }],
          bubble: { x: 400, y: 170, text: 'J’adore bricoler mes petites fusées !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'station_atelier',
          bright: false,
          actors: [
            { type: 'astronaut', ...YANIS, x: 225, y: 248, mood: 'surprised', interactedMood: 'sad' },
            { type: 'astronaut', ...HUGO, x: 455, y: 242, interactedX: 395, facing: 'left', mood: 'angry', interactive: true },
          ],
          bubble: { x: 440, y: 170, text: 'Hé ! Donne-moi ça !', tone: 'loud' },
        };
      case 3:
        return {
          backdrop: 'station_atelier',
          bright: false,
          actors: [{ type: 'astronaut', ...YANIS, x: 335, y: 252, mood: 'sad', interactive: true }],
          bubble: { x: 400, y: 175, text: 'Je n’ose pas dire non…', tone: 'warm' },
        };
      case 4:
        return {
          backdrop: 'station_atelier',
          bright: false,
          actors: [
            { type: 'astronaut', ...YANIS, x: 215, y: 250, mood: 'scared' },
            { type: 'astronaut', ...HUGO, x: 465, y: 242, facing: 'left', mood: 'angry', holding: 'star', interactive: true },
          ],
          bubble: { x: 445, y: 170, text: 'Hugo recommence encore !', tone: 'loud' },
        };
      case 5:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 235, y: 248, mood: 'sad', interactedMood: 'calm' },
            { type: 'robot', x: 465, y: 262, facing: 'left', robotMood: 'protective', robotColor: '#2563EB', interactive: true },
          ],
          bubble: { x: 420, y: 180, text: 'Est-ce que ce jeu te plaît, Yanis ?', tone: 'gentle' },
        };
      case 6:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 205, y: 246, mood: 'surprised', interactedMood: 'proud' },
            { type: 'robot', x: 505, y: 262, facing: 'left', robotMood: 'protective', robotColor: '#2563EB' },
          ],
          props: [{ kind: 'shield', x: 352, y: 220, scale: 1.15, interactive: true }],
          bubble: { x: 400, y: 155, text: 'Tu as le droit de dire NON !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 7:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 265, y: 244, mood: 'firm', holding: 'shield', interactive: true },
            { type: 'robot', x: 475, y: 262, facing: 'left', robotMood: 'happy', robotColor: '#2563EB' },
          ],
          bubble: { x: 390, y: 165, text: 'Bien droit, voix claire : NON, arrête !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 8:
        return {
          backdrop: 'station_atelier',
          actors: [{ type: 'astronaut', ...YANIS, x: 335, y: 244, mood: 'firm', interactedMood: 'proud', holding: 'shield', interactive: true }],
          bubble: { x: 400, y: 165, text: 'Non, je ne veux pas !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 9:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 235, y: 246, mood: 'calm', interactedMood: 'firm', interactive: true },
            { type: 'astronaut', ...HUGO, x: 475, y: 244, facing: 'left', mood: 'angry' },
          ],
          bubble: { x: 395, y: 170, text: 'Courage, je sors mon Bouclier du NON !', tone: 'warm' },
        };
      case 10:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 215, y: 244, mood: 'firm', holding: 'shield' },
            { type: 'astronaut', ...HUGO, x: 485, y: 244, interactedX: 540, facing: 'left', mood: 'surprised' },
          ],
          props: [{ kind: 'shield', x: 356, y: 225, scale: 1.15, interactive: true }],
          bubble: { x: 395, y: 155, text: 'NON Hugo ! Laisse ma feuille !', tone: 'loud' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 235, y: 245, mood: 'calm', interactedMood: 'happy' },
            { type: 'astronaut', ...HUGO, x: 475, y: 245, facing: 'left', mood: 'sad', interactedMood: 'calm', interactive: true },
          ],
          bubble: { x: 430, y: 170, text: 'D’accord Yanis, pardon, j’arrête !', tone: 'gentle' },
        };
      case 12:
        return {
          backdrop: 'station_atelier',
          actors: [
            { type: 'astronaut', ...YANIS, x: 225, y: 245, mood: 'proud', holding: 'shield', interactive: true },
            { type: 'robot', x: 370, y: 262, robotMood: 'protective', robotColor: '#2563EB' },
            { type: 'commander', role: 'stella', x: 515, y: 212, facing: 'left' },
          ],
          bubble: { x: 400, y: 150, text: 'Si ça continue, on prévient un adulte !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'station_atelier',
          actors: [{ type: 'astronaut', ...YANIS, x: 335, y: 242, interactedY: 224, mood: 'proud', holding: 'shield', interactive: true }],
          props: [{ kind: 'star', x: 205, y: 155, scale: 0.7 }, { kind: 'star', x: 525, y: 155, scale: 0.7 }],
          bubble: { x: 400, y: 150, text: 'Dire NON, c’est prendre soin de moi !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 7. INÈS ET LE SECRET DE LA COMÈTE (DEMANDER DE L'AIDE)
  // =========================================================================
  if (book === 'aide') {
    switch (page) {
      case 1:
        return {
          backdrop: 'comet_observatory',
          actors: [{ type: 'astronaut', ...INES, x: 255, y: 246, mood: 'happy', interactive: true }],
          props: [{ kind: 'telescope', x: 465, y: 265, scale: 1 }],
          bubble: { x: 400, y: 165, text: 'Oh, la belle comète brillante !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'comet_observatory',
          bright: false,
          actors: [
            { type: 'astronaut', ...INES, x: 205, y: 250, mood: 'scared' },
            { type: 'astronaut', ...VIKTOR, x: 455, y: 242, facing: 'left', mood: 'angry', interactive: true },
            { type: 'astronaut', ...HUGO, x: 565, y: 242, facing: 'left', mood: 'angry' },
          ],
          bubble: { x: 465, y: 168, text: 'Ne dis rien aux adultes !', tone: 'loud' },
        };
      case 3:
        return {
          backdrop: 'comet_observatory',
          bright: false,
          actors: [{ type: 'astronaut', ...INES, x: 335, y: 252, mood: 'sad' }],
          props: [{ kind: 'meteor', x: 360, y: 175, scale: 1.1, interactive: true }],
          bubble: { x: 400, y: 130, text: 'Ce mauvais secret est trop lourd…', tone: 'warm' },
        };
      case 4:
        return {
          backdrop: 'comet_observatory',
          bright: false,
          actors: [{ type: 'astronaut', ...INES, x: 335, y: 250, mood: 'crying', interactive: true }],
          bubble: { x: 400, y: 175, text: 'Est-ce que j’ai le droit de demander de l’aide ?', tone: 'warm' },
        };
      case 5:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'astronaut', ...INES, x: 245, y: 248, mood: 'sad', interactedMood: 'calm' },
            { type: 'commander', role: 'orion', x: 465, y: 212, facing: 'left', interactive: true },
          ],
          bubble: { x: 410, y: 155, text: 'On ne garde jamais un mauvais secret !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 6:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'commander', role: 'stella', x: 185, y: 210, facing: 'right', interactive: true },
            { type: 'commander', role: 'orion', x: 345, y: 210, facing: 'right' },
            { type: 'robot', x: 515, y: 262, facing: 'left', robotMood: 'protective', robotColor: '#4F46E5' },
          ],
          bubble: { x: 400, y: 145, text: 'Nous sommes là pour te protéger !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 7:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'astronaut', ...INES, x: 185, y: 248, interactedX: 305, mood: 'calm', interactedMood: 'firm', interactive: true },
            { type: 'commander', role: 'orion', x: 335, y: 212, interactedX: 410, facing: 'right' },
            { type: 'commander', role: 'stella', x: 550, y: 212, facing: 'left' },
          ],
          bubble: { x: 400, y: 150, text: 'Je vais tout raconter !', tone: 'gentle' },
        };
      case 8:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'astronaut', ...INES, x: 255, y: 248, mood: 'firm', interactedMood: 'calm', interactive: true },
            { type: 'commander', role: 'stella', x: 455, y: 212, facing: 'left' },
          ],
          bubble: { x: 400, y: 150, text: 'Commandante, j’ai besoin d’aide !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 9:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'astronaut', ...INES, x: 255, y: 245, mood: 'happy' },
            { type: 'commander', role: 'stella', x: 455, y: 212, facing: 'left' },
          ],
          props: [{ kind: 'meteor', x: 355, y: 175, scale: 0.9, transformToStar: true, interactive: true }],
          bubble: { x: 400, y: 130, text: 'Quel soulagement ! Le rocher disparaît !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'astronaut', ...INES, x: 165, y: 248, mood: 'calm' },
            { type: 'commander', role: 'stella', x: 315, y: 212, facing: 'right', interactive: true },
            { type: 'astronaut', ...VIKTOR, x: 505, y: 246, facing: 'left', mood: 'sad' },
          ],
          bubble: { x: 400, y: 150, text: 'Le télescope appartient à tout le monde !', tone: 'gentle' },
        };
      case 11:
        return {
          backdrop: 'comet_observatory',
          actors: [{ type: 'astronaut', ...INES, x: 245, y: 246, mood: 'happy' }],
          props: [{ kind: 'telescope', x: 445, y: 265, scale: 1.08, interactive: true }],
          bubble: { x: 400, y: 165, text: 'Super ! Je peux observer la comète !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'commander', role: 'orion', x: 175, y: 212, facing: 'right' },
            { type: 'astronaut', ...INES, x: 340, y: 244, interactedY: 226, mood: 'proud', interactive: true },
            { type: 'commander', role: 'stella', x: 505, y: 212, facing: 'left' },
          ],
          bubble: { x: 400, y: 150, text: 'Merci de m’avoir écoutée et protégée !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'comet_observatory',
          actors: [
            { type: 'astronaut', ...INES, x: 295, y: 244, mood: 'happy', holding: 'star', interactive: true },
            { type: 'robot', x: 455, y: 262, facing: 'left', robotMood: 'happy', robotColor: '#4F46E5' },
          ],
          bubble: { x: 400, y: 160, text: 'On n’est jamais obligé de garder un souci pour soi !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 8. PERSONNE TOUT SEUL SUR MARS (INCLURE)
  // =========================================================================
  if (book === 'inclure') {
    switch (page) {
      case 1:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 240, y: 252, interactedY: 224, mood: 'happy', interactive: true },
            { type: 'astronaut', ...TOM, x: 455, y: 252, interactedY: 226, facing: 'left', mood: 'happy' },
          ],
          bubble: { x: 400, y: 170, text: 'C’est la récréation sur Mars !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 2:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 205, y: 252, mood: 'happy' },
            { type: 'astronaut', ...TOM, x: 495, y: 252, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'planet_ball', x: 375, y: 225, scale: 1, interactive: true }],
          bubble: { x: 400, y: 155, text: 'Attrape le ballon-planète !', tone: 'warm' },
        };
      case 3:
        return {
          backdrop: 'mars_dunes',
          bright: false,
          actors: [
            { type: 'alien', alienKind: 'tiny_violet', x: 175, y: 312, alienMood: 'sad', interactive: true },
            { type: 'astronaut', ...TOM, x: 520, y: 252, facing: 'right', mood: 'happy' },
          ],
          bubble: { x: 260, y: 245, text: 'Zuzu regarde tout seul de loin…', tone: 'warm' },
        };
      case 4:
        return {
          backdrop: 'mars_dunes',
          bright: false,
          actors: [{ type: 'alien', alienKind: 'tiny_violet', x: 175, y: 312, alienMood: 'sad' }],
          props: [{ kind: 'rover', x: 445, y: 318, scale: 1.05, interactive: true }],
          bubble: { x: 315, y: 235, text: 'Personne ne pense jamais à moi…', tone: 'warm' },
        };
      case 5:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'alien', alienKind: 'tiny_violet', x: 185, y: 312, alienMood: 'sad' },
            { type: 'astronaut', ...CAMILLE, x: 485, y: 252, interactedX: 430, facing: 'left', mood: 'sad', interactedMood: 'calm', interactive: true },
          ],
          bubble: { x: 465, y: 180, text: 'Regarde, Zuzu est tout seul !', tone: 'warm' },
        };
      case 6:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 275, y: 252, interactedX: 215, facing: 'left', mood: 'happy', interactive: true },
            { type: 'astronaut', ...TOM, x: 465, y: 252, facing: 'left', mood: 'happy' },
          ],
          bubble: { x: 400, y: 175, text: 'Et si on jouait à trois avec Zuzu ?', tone: 'gentle' },
        };
      case 7:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'alien', alienKind: 'tiny_violet', x: 215, y: 310, alienMood: 'sad', interactedAlienMood: 'happy', interactive: true },
            { type: 'astronaut', ...CAMILLE, x: 415, y: 252, interactedX: 335, facing: 'left', mood: 'happy' },
          ],
          bubble: { x: 390, y: 180, text: 'Tu veux être notre copilote, Zuzu ?', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 8:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'alien', alienKind: 'tiny_violet', x: 235, y: 308, interactedX: 345, interactedY: 278, alienMood: 'happy', interactive: true },
            { type: 'astronaut', ...CAMILLE, x: 465, y: 252, facing: 'left', mood: 'proud' },
          ],
          bubble: { x: 395, y: 185, text: 'Oh oui ! Je connais des passages secrets !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 9:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 205, y: 252, mood: 'happy' },
            { type: 'alien', alienKind: 'tiny_violet', x: 345, y: 265, alienMood: 'happy' },
          ],
          props: [{ kind: 'rover', x: 375, y: 318, scale: 1.15, interactive: true }, { kind: 'crystal', x: 585, y: 335, color: '#F472B6', scale: 0.9 }],
          bubble: { x: 400, y: 175, text: 'Super guide, Zuzu !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 165, y: 252, mood: 'happy' },
            { type: 'alien', alienKind: 'tiny_violet', x: 355, y: 304, interactedY: 280, alienMood: 'happy' },
            { type: 'astronaut', ...TOM, x: 525, y: 252, facing: 'left', mood: 'happy' },
          ],
          props: [{ kind: 'planet_ball', x: 375, y: 215, scale: 0.95, interactive: true }],
          bubble: { x: 400, y: 150, text: 'Super passe, Zuzu !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 185, y: 252, mood: 'proud', interactive: true },
            { type: 'alien', alienKind: 'tiny_violet', x: 355, y: 304, alienMood: 'happy' },
            { type: 'astronaut', ...TOM, x: 495, y: 252, facing: 'left', mood: 'proud' },
          ],
          bubble: { x: 400, y: 170, text: 'Il y a toujours de la place dans notre cercle !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 205, y: 252, mood: 'happy', holding: 'cookie', interactive: true },
            { type: 'alien', alienKind: 'tiny_violet', x: 355, y: 304, alienMood: 'happy' },
            { type: 'astronaut', ...TOM, x: 485, y: 252, facing: 'left', mood: 'happy', holding: 'cookie' },
          ],
          bubble: { x: 400, y: 170, text: 'Miam, les biscuits-étoiles entre amis !', tone: 'warm' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'mars_dunes',
          actors: [
            { type: 'astronaut', ...CAMILLE, x: 235, y: 250, interactedY: 232, mood: 'proud', interactive: true },
            { type: 'alien', alienKind: 'tiny_violet', x: 425, y: 304, interactedY: 282, alienMood: 'happy' },
          ],
          props: [{ kind: 'star', x: 360, y: 175, scale: 0.85 }],
          bubble: { x: 400, y: 140, text: 'Personne tout seul sur Mars !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 9. LA STATION DES PETITS GESTES (GENTILLESSE)
  // =========================================================================
  if (book === 'gentil') {
    switch (page) {
      case 1:
        return {
          backdrop: 'nova_corridor',
          bright: false,
          actors: [
            { type: 'astronaut', ...SACHA, x: 225, y: 248, mood: 'sad', interactive: true },
            { type: 'astronaut', ...LEA, x: 495, y: 248, facing: 'left', mood: 'sad' },
          ],
          props: [{ kind: 'lantern', x: 368, y: 165, lit: false }],
          bubble: { x: 400, y: 135, text: 'La Station Nova est toute grise ce matin…', tone: 'warm' },
        };
      case 2:
        return {
          backdrop: 'nova_corridor',
          bright: false,
          actors: [
            { type: 'astronaut', ...SACHA, x: 265, y: 246, mood: 'calm', interactedMood: 'happy', interactive: true },
            { type: 'robot', x: 455, y: 262, facing: 'left', robotMood: 'happy' },
          ],
          bubble: { x: 400, y: 165, text: 'Comment remettre de la lumière ici ?', tone: 'warm' },
        };
      case 3:
        return {
          backdrop: 'nova_corridor',
          actors: [
            { type: 'astronaut', ...SACHA, x: 235, y: 248, interactedX: 295, mood: 'happy', holding: 'crystal', interactive: true },
            { type: 'commander', role: 'orion', x: 465, y: 212, facing: 'left' },
          ],
          props: [{ kind: 'crystal', x: 375, y: 340, color: '#FACC15', scale: 0.75 }],
          bubble: { x: 400, y: 155, text: 'Je vous aide à tout ramasser !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 4:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...SACHA, x: 225, y: 246, mood: 'proud' },
            { type: 'commander', role: 'orion', x: 475, y: 212, facing: 'left' },
          ],
          props: [{ kind: 'lantern', x: 368, y: 160, lit: true, scale: 1.15, interactive: true }],
          bubble: { x: 400, y: 125, text: 'La première lanterne s’allume !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 5:
        return {
          backdrop: 'nova_corridor',
          actors: [
            { type: 'astronaut', ...SACHA, x: 245, y: 246, interactedX: 300, mood: 'calm', interactedMood: 'happy', interactive: true },
            { type: 'astronaut', ...LEA, x: 455, y: 252, facing: 'left', mood: 'crying', interactedMood: 'calm' },
          ],
          bubble: { x: 400, y: 165, text: 'Je reste avec toi le temps que ça passe.', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 6:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...SACHA, x: 225, y: 246, mood: 'happy' },
            { type: 'astronaut', ...LEA, x: 475, y: 246, facing: 'left', mood: 'happy' },
          ],
          props: [
            { kind: 'lantern', x: 315, y: 155, lit: true },
            { kind: 'lantern', x: 420, y: 155, lit: true, interactive: true },
          ],
          bubble: { x: 400, y: 120, text: 'Ping ! Une deuxième lumière rayonne !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 7:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...SACHA, x: 245, y: 246, mood: 'happy', holding: 'cookie', interactive: true },
            { type: 'astronaut', ...TOM, x: 465, y: 246, facing: 'left', mood: 'sad', interactedMood: 'happy', holding: 'cookie' },
          ],
          bubble: { x: 400, y: 165, text: 'On partage le biscuit doré !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 8:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...SACHA, x: 235, y: 246, mood: 'happy', interactive: true },
            { type: 'robot', x: 475, y: 262, interactedX: 415, facing: 'left', robotMood: 'lonely', interactedRobotMood: 'happy' },
          ],
          bubble: { x: 400, y: 165, text: 'Viens construire la fusée avec nous !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      case 9:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...LEA, x: 185, y: 246, mood: 'happy', interactive: true },
            { type: 'astronaut', ...TOM, x: 345, y: 246, mood: 'happy' },
            { type: 'astronaut', ...SACHA, x: 505, y: 246, facing: 'left', mood: 'proud' },
          ],
          bubble: { x: 400, y: 165, text: 'La gentillesse est contagieuse !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 10:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'commander', role: 'orion', x: 185, y: 212, facing: 'right' },
            { type: 'astronaut', ...SACHA, x: 345, y: 246, mood: 'happy', holding: 'lantern' },
            { type: 'commander', role: 'stella', x: 505, y: 212, facing: 'left' },
          ],
          props: [
            { kind: 'lantern', x: 265, y: 130, lit: true },
            { kind: 'lantern', x: 375, y: 120, lit: true, interactive: true },
            { kind: 'lantern', x: 485, y: 130, lit: true },
          ],
          bubble: { x: 400, y: 100, text: 'Toute la station s’illumine !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 11:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [{ type: 'astronaut', ...SACHA, x: 335, y: 244, interactedY: 224, mood: 'proud', holding: 'lantern', interactive: true }],
          props: [{ kind: 'star', x: 205, y: 125, scale: 0.7 }, { kind: 'star', x: 525, y: 125, scale: 0.7 }],
          bubble: { x: 400, y: 150, text: 'Waouh ! La Station Nova brille !', tone: 'warm' },
          sparklesOnTap: true,
        };
      case 12:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...SACHA, x: 245, y: 244, mood: 'proud', interactive: true },
            { type: 'commander', role: 'stella', x: 455, y: 212, facing: 'left' },
          ],
          bubble: { x: 400, y: 150, text: 'Chaque petit geste change le monde !', tone: 'gentle' },
          sparklesOnTap: true,
        };
      default:
        return {
          backdrop: 'nova_corridor',
          bright: true,
          actors: [
            { type: 'astronaut', ...LEA, x: 175, y: 246, mood: 'happy' },
            { type: 'astronaut', ...SACHA, x: 335, y: 244, interactedY: 224, mood: 'proud', holding: 'lantern', interactive: true },
            { type: 'robot', x: 505, y: 262, facing: 'left', robotMood: 'happy' },
          ],
          props: [{ kind: 'lantern', x: 245, y: 130, lit: true }, { kind: 'lantern', x: 495, y: 130, lit: true }],
          bubble: { x: 400, y: 150, text: 'Vive les petits gestes de gentillesse !', tone: 'gentle' },
          sparklesOnTap: true,
        };
    }
  }

  // =========================================================================
  // 10. LES RÈGLES DE LA BASE ÉTOILE (VIVRE-ENSEMBLE)
  // =========================================================================
  switch (page) {
    case 1:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 205, y: 246, interactedY: 228, mood: 'happy', interactive: true },
          { type: 'astronaut', ...LEA, x: 355, y: 246, mood: 'happy' },
          { type: 'robot', x: 515, y: 264, facing: 'left', robotMood: 'happy' },
        ],
        bubble: { x: 400, y: 165, text: 'Bienvenue à la Base Étoile !', tone: 'warm' },
        sparklesOnTap: true,
      };
    case 2:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 335, y: 246, mood: 'proud', interactive: true },
        ],
        bubble: { x: 400, y: 165, text: 'Et si on n’avait aucune règle ?', tone: 'warm' },
      };
    case 3:
      return {
        backdrop: 'base_etoile',
        bright: false,
        actors: [
          { type: 'astronaut', ...TOM, x: 245, y: 248, interactedX: 285, mood: 'angry', interactive: true },
          { type: 'astronaut', ...LEA, x: 415, y: 265, facing: 'left', mood: 'crying' },
        ],
        bubble: { x: 390, y: 165, text: 'Aïe ! On se bouscule tous !', tone: 'loud' },
      };
    case 4:
      return {
        backdrop: 'base_etoile',
        bright: false,
        actors: [
          { type: 'astronaut', ...TOM, x: 185, y: 248, mood: 'angry' },
          { type: 'robot', x: 355, y: 268, robotMood: 'sad', interactive: true },
          { type: 'astronaut', ...MARCO, x: 515, y: 248, facing: 'left', mood: 'angry' },
        ],
        props: [{ kind: 'meteor', x: 270, y: 365, scale: 0.6 }, { kind: 'meteor', x: 465, y: 370, scale: 0.6 }],
        bubble: { x: 400, y: 165, text: 'Trop de bruit et de désordre !', tone: 'loud' },
      };
    case 5:
      return {
        backdrop: 'base_etoile',
        bright: false,
        actors: [
          { type: 'astronaut', ...TOM, x: 335, y: 254, mood: 'sad', interactive: true },
        ],
        bubble: { x: 400, y: 175, text: 'Oups… sans règles, personne ne s’amuse !', tone: 'warm' },
      };
    case 6:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 165, y: 250, mood: 'calm' },
          { type: 'commander', role: 'stella', x: 525, y: 212, facing: 'left' },
        ],
        props: [{ kind: 'rules', x: 308, y: 200, rulesChecked: 0, interactive: true }],
        bubble: { x: 400, y: 145, text: 'Choisissons nos règles ensemble !', tone: 'gentle' },
      };
    case 7:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 175, y: 248, mood: 'happy' },
          { type: 'astronaut', ...LEA, x: 525, y: 248, facing: 'left', mood: 'happy' },
        ],
        props: [{ kind: 'rules', x: 308, y: 200, rulesChecked: 1, interactive: true }],
        bubble: { x: 400, y: 145, text: 'Règle n°1 : Garder des gestes doux !', tone: 'gentle' },
        sparklesOnTap: true,
      };
    case 8:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...LEA, x: 175, y: 248, mood: 'happy' },
          { type: 'astronaut', ...TOM, x: 525, y: 248, facing: 'left', mood: 'calm' },
        ],
        props: [{ kind: 'rules', x: 308, y: 200, rulesChecked: 2, interactive: true }],
        bubble: { x: 400, y: 145, text: 'Règle n°2 : S’écouter chacun son tour !', tone: 'gentle' },
        sparklesOnTap: true,
      };
    case 9:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'robot', x: 185, y: 266, robotMood: 'happy' },
          { type: 'astronaut', ...TOM, x: 525, y: 248, facing: 'left', mood: 'happy' },
        ],
        props: [{ kind: 'rules', x: 308, y: 200, rulesChecked: 3, interactive: true }],
        bubble: { x: 400, y: 145, text: 'Règle n°3 : Ranger le matériel !', tone: 'gentle' },
        sparklesOnTap: true,
      };
    case 10:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 165, y: 248, mood: 'proud' },
          { type: 'commander', role: 'stella', x: 535, y: 212, facing: 'left' },
        ],
        props: [{ kind: 'rules', x: 308, y: 200, rulesChecked: 4, interactive: true }],
        bubble: { x: 400, y: 145, text: 'Bravo ! Les 4 règles d’or sont signées !', tone: 'gentle' },
        sparklesOnTap: true,
      };
    case 11:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 195, y: 246, interactedY: 230, mood: 'happy', interactive: true },
          { type: 'astronaut', ...LEA, x: 350, y: 246, mood: 'happy' },
          { type: 'robot', x: 505, y: 264, facing: 'left', robotMood: 'happy' },
        ],
        props: [{ kind: 'rocket', x: 645, y: 225, scale: 0.75 }],
        bubble: { x: 400, y: 165, text: 'On joue ensemble en toute sécurité !', tone: 'warm' },
        sparklesOnTap: true,
      };
    case 12:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 245, y: 244, interactedY: 226, mood: 'proud', interactive: true },
          { type: 'astronaut', ...LEA, x: 455, y: 246, facing: 'left', mood: 'happy' },
        ],
        bubble: { x: 400, y: 165, text: 'Avec de bonnes règles, on s’amuse mieux !', tone: 'gentle' },
        sparklesOnTap: true,
      };
    default:
      return {
        backdrop: 'base_etoile',
        actors: [
          { type: 'astronaut', ...TOM, x: 150, y: 248, interactedY: 232, mood: 'proud', interactive: true },
          { type: 'astronaut', ...LEA, x: 545, y: 248, facing: 'left', mood: 'proud' },
        ],
        props: [{ kind: 'rules', x: 308, y: 200, rulesChecked: 4 }],
        bubble: { x: 400, y: 145, text: 'Vive le vivre-ensemble à la Base Étoile !', tone: 'gentle' },
        sparklesOnTap: true,
      };
  }
}

function renderProp(prop: PropSpec, interacted: boolean) {
  if (prop.kind === 'compass') {
    return <EmotionCompass activeColor={prop.color} scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'star') {
    return <WordStar label={prop.label} scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'meteor') {
    if (prop.transformToStar && interacted) {
      return <WordStar label="DOUX" scale={(prop.scale ?? 1) * 0.95} />;
    }
    return <WordMeteorite scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'shield') {
    return <NonShield scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'rocket') {
    return <SpaceRocket scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'lantern') {
    return <KindnessLantern lit={Boolean(prop.lit)} scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'crystal') {
    return <CrystalGem color={prop.color} scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'rules') {
    const checked = Math.min(4, (prop.rulesChecked ?? 0) + (interacted ? 1 : 0));
    return <BaseRulesBoard rulesChecked={checked} scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'rover') {
    return <LunarRover scale={prop.scale ?? 1} />;
  }
  if (prop.kind === 'planet_ball') {
    return (
      <g transform={`scale(${prop.scale ?? 1})`}>
        <circle cx="28" cy="28" r="24" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
        <ellipse cx="28" cy="28" rx="34" ry="8" fill="none" stroke="#FDE047" strokeWidth="4" transform="rotate(-18 28 28)" />
      </g>
    );
  }
  // telescope
  return (
    <g transform={`scale(${prop.scale ?? 1})`}>
      <line x1="48" y1="68" x2="26" y2="128" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
      <line x1="48" y1="68" x2="70" y2="128" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
      <line x1="48" y1="68" x2="48" y2="132" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
      <g transform="rotate(-24 48 62)">
        <rect x="12" y="46" width="84" height="24" rx="10" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
        <rect x="88" y="42" width="16" height="32" rx="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
      </g>
    </g>
  );
}

export function SpaceInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: Props) {
  const bp = getSceneBlueprint(sceneKey);
  const bright = interacted && bp.interactedBright !== undefined ? bp.interactedBright : bp.bright ?? true;

  return (
    <g>
      <SpaceBackdrop variant={bp.backdrop} bright={bright} />

      {/* Render Props */}
      {bp.props?.map((prop, idx) => {
        const isInteractive = Boolean(prop.interactive);
        return (
          <motion.g
            key={`prop-${idx}`}
            onClick={isInteractive ? onTrigger : undefined}
            className={isInteractive ? 'cursor-pointer' : undefined}
            animate={
              isInteractive && interacted
                ? { x: prop.x, y: prop.y - 10, scale: 1.06 }
                : { x: prop.x, y: prop.y, scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
            whileTap={isInteractive ? { scale: 0.95 } : undefined}
          >
            {renderProp(prop, interacted)}
            {isInteractive && !interacted && <TouchRing cx={44} cy={44} />}
          </motion.g>
        );
      })}

      {/* Render Actors */}
      {bp.actors.map((actor, idx) => {
        const targetX = interacted && actor.interactedX !== undefined ? actor.interactedX : actor.x;
        const targetY = interacted && actor.interactedY !== undefined ? actor.interactedY : actor.y;
        const isInteractive = Boolean(actor.interactive);

        return (
          <motion.g
            key={`actor-${idx}`}
            onClick={isInteractive ? onTrigger : undefined}
            className={isInteractive ? 'cursor-pointer' : undefined}
            initial={{ x: actor.x, y: actor.y }}
            animate={{ x: targetX, y: targetY }}
            transition={{ type: 'spring', stiffness: 170, damping: 15 }}
            whileTap={isInteractive ? { scale: 0.96 } : undefined}
          >
            {actor.type === 'astronaut' && (
              <AstronautCharacter
                mood={interacted && actor.interactedMood ? actor.interactedMood : actor.mood ?? 'happy'}
                suitColor={actor.suitColor}
                accentColor={actor.accentColor}
                skinColor={actor.skinColor}
                hairColor={actor.hairColor}
                facing={actor.facing}
                scale={actor.scale}
                holding={actor.holding}
              />
            )}
            {actor.type === 'robot' && (
              <LittleRobotCharacter
                mood={interacted && actor.interactedRobotMood ? actor.interactedRobotMood : actor.robotMood ?? 'happy'}
                bodyColor={actor.robotColor}
                facing={actor.facing}
                scale={actor.scale}
                lightOn={interacted && actor.interactedLightOn !== undefined ? actor.interactedLightOn : actor.lightOn ?? true}
              />
            )}
            {actor.type === 'commander' && (
              <CommanderCharacter role={actor.role} facing={actor.facing} scale={actor.scale} />
            )}
            {actor.type === 'alien' && (
              <AlienFriendCharacter
                kind={actor.alienKind}
                mood={interacted && actor.interactedAlienMood ? actor.interactedAlienMood : actor.alienMood ?? 'happy'}
                scale={actor.scale}
              />
            )}
            {isInteractive && !interacted && <TouchRing cx={58} cy={78} />}
          </motion.g>
        );
      })}

      {/* Tap Sparkles Celebration */}
      <AnimatePresence>
        {interacted && bp.sparklesOnTap && (
          <motion.g
            key={`spark-${tapCount}`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0.85], scale: [0.7, 1.08, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            pointerEvents="none"
          >
            <g transform="translate(155, 118) scale(0.45)">
              <WordStar />
            </g>
            <g transform="translate(605, 128) scale(0.42)">
              <WordStar />
            </g>
          </motion.g>
        )}
      </AnimatePresence>

      {/* Interactive Speech Bubble */}
      {interacted && bp.bubble && (
        <SpeechBubble x={bp.bubble.x} y={bp.bubble.y} text={bp.bubble.text} tone={bp.bubble.tone ?? 'gentle'} />
      )}
    </g>
  );
}

/**
 * Reusable cover artwork for all 10 Grande Section Space books
 * Used in LibraryLanding thumbnails and StoryBookCover animated hero
 */
export function SpaceBookCoverArt({
  bookId,
  animated = false,
}: {
  bookId: SpaceBookId;
  animated?: boolean;
}) {
  const bobProps = animated
    ? {
        animate: { y: [0, -10, 0] },
        transition: { repeat: Infinity, duration: 2.8, ease: 'easeInOut' as const },
      }
    : {};

  if (bookId === 'espace-emotions') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Solal et la Boussole des Émotions">
        <SpaceBackdrop variant="station_window" />
        <g transform="translate(215, 240)">
          <motion.g {...bobProps}>
            <AstronautCharacter {...SOLAL} mood="happy" holding="compass" />
          </motion.g>
        </g>
        <g transform="translate(362, 225)">
          <EmotionCompass activeColor="#FACC15" scale={1.1} />
        </g>
        <g transform="translate(505, 212)">
          <CommanderCharacter role="stella" facing="left" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-mots') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Les Mots-Étoiles du Vaisseau Lumière">
        <SpaceBackdrop variant="spaceship_bridge" />
        <g transform="translate(185, 240)">
          <AstronautCharacter {...MAEL} mood="happy" holding="star" />
        </g>
        <g transform="translate(358, 172)">
          <motion.g {...bobProps}>
            <WordStar label="DOUX" scale={1.1} />
          </motion.g>
        </g>
        <g transform="translate(495, 240)">
          <AstronautCharacter {...LINA} facing="left" mood="happy" holding="star" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-robot-empathie') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Bip-Bop sur la Base Lunaire">
        <SpaceBackdrop variant="lunar_base" />
        <g transform="translate(230, 274)">
          <motion.g {...bobProps}>
            <LittleRobotCharacter mood="happy" lightOn />
          </motion.g>
        </g>
        <g transform="translate(430, 246)">
          <AstronautCharacter {...NORA} facing="left" mood="happy" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-differences') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Les Amis de la Planète Prisma">
        <SpaceBackdrop variant="prisma_planet" />
        <g transform="translate(135, 280)">
          <AlienFriendCharacter kind="round_coral" mood="happy" />
        </g>
        <g transform="translate(275, 248)">
          <motion.g {...bobProps}>
            <AstronautCharacter {...MAYA} mood="proud" />
          </motion.g>
        </g>
        <g transform="translate(425, 240)">
          <AlienFriendCharacter kind="tall_mint" mood="happy" />
        </g>
        <g transform="translate(560, 280)">
          <AlienFriendCharacter kind="star_gold" mood="happy" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-vrai-ami') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Mission sur la Planète Mystère">
        <SpaceBackdrop variant="mystery_planet" />
        <g transform="translate(125, 212)">
          <SpaceRocket scale={0.9} />
        </g>
        <g transform="translate(290, 248)">
          <motion.g {...bobProps}>
            <AstronautCharacter {...TIMO} mood="happy" holding="crystal" />
          </motion.g>
        </g>
        <g transform="translate(475, 248)">
          <AstronautCharacter {...ELOA} facing="left" mood="proud" holding="crystal" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-dire-non') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Yanis et le Bouclier du Non">
        <SpaceBackdrop variant="station_atelier" />
        <g transform="translate(215, 244)">
          <AstronautCharacter {...YANIS} mood="firm" holding="shield" />
        </g>
        <g transform="translate(362, 218)">
          <motion.g {...bobProps}>
            <NonShield scale={1.15} />
          </motion.g>
        </g>
        <g transform="translate(515, 260)">
          <LittleRobotCharacter facing="left" mood="protective" bodyColor="#2563EB" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-demander-aide') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Inès et le Secret de la Comète">
        <SpaceBackdrop variant="comet_observatory" />
        <g transform="translate(185, 212)">
          <CommanderCharacter role="orion" facing="right" />
        </g>
        <g transform="translate(340, 244)">
          <motion.g {...bobProps}>
            <AstronautCharacter {...INES} mood="happy" holding="star" />
          </motion.g>
        </g>
        <g transform="translate(495, 212)">
          <CommanderCharacter role="stella" facing="left" />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-inclure') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Personne Tout Seul sur Mars">
        <SpaceBackdrop variant="mars_dunes" />
        <g transform="translate(185, 250)">
          <AstronautCharacter {...CAMILLE} mood="happy" />
        </g>
        <g transform="translate(350, 304)">
          <motion.g {...bobProps}>
            <AlienFriendCharacter kind="tiny_violet" mood="happy" />
          </motion.g>
        </g>
        <g transform="translate(475, 315)">
          <LunarRover scale={1.08} />
        </g>
      </svg>
    );
  }

  if (bookId === 'espace-gentillesse') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="La Station des Petits Gestes">
        <SpaceBackdrop variant="nova_corridor" bright />
        <g transform="translate(215, 244)">
          <motion.g {...bobProps}>
            <AstronautCharacter {...SACHA} mood="proud" holding="lantern" />
          </motion.g>
        </g>
        <g transform="translate(370, 140)">
          <KindnessLantern lit scale={1.15} />
        </g>
        <g transform="translate(485, 244)">
          <AstronautCharacter {...LEA} facing="left" mood="happy" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Les Règles de la Base Étoile">
      <SpaceBackdrop variant="base_etoile" />
      <g transform="translate(155, 246)">
        <AstronautCharacter {...TOM} mood="proud" />
      </g>
      <g transform="translate(308, 196)">
        <motion.g {...bobProps}>
          <BaseRulesBoard rulesChecked={4} />
        </motion.g>
      </g>
      <g transform="translate(530, 246)">
        <AstronautCharacter {...LEA} facing="left" mood="happy" />
      </g>
    </svg>
  );
}
