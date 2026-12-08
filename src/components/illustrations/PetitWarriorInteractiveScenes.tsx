import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PetitWarriorSceneKey } from '../../types';
import {
  AngerCloud,
  DruidessCharacter,
  FlowerCrown,
  FluffyDog,
  FruitBasket,
  OldBardCharacter,
  PetitGuerrierCharacter,
  RedApple,
  SquirrelCharacter,
  TallGrassCluster,
  VillageAdult,
  VillageBackdrop,
  VillageDrum,
  VillageFriend,
  VillageLantern,
  WoodenShield,
  YellowFlower,
} from './PetitWarriorAssets';
import { SpeechBubble } from './StoryAssets';
import { PetitWarriorMoreScenes } from './PetitWarriorMoreScenes';

interface Props {
  sceneKey: PetitWarriorSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function PetitWarriorInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: Props) {
  const isJoie = sceneKey.startsWith('pg_joie_');
  const isTristesse = sceneKey.startsWith('pg_tristesse_');
  const isColere = sceneKey.startsWith('pg_colere_');
  const isPeur = sceneKey.startsWith('pg_peur_');

  if (!isJoie && !isTristesse && !isColere && !isPeur) {
    return (
      <PetitWarriorMoreScenes
        sceneKey={sceneKey}
        interacted={interacted}
        tapCount={tapCount}
        onTrigger={onTrigger}
        TouchRing={TouchRing}
        HeartBadge={HeartBadge}
      />
    );
  }

  const backdropVariant = isJoie
    ? 'campfire'
    : isTristesse
      ? 'meadow_tall_grass'
      : isColere
        ? 'orchard_crate'
        : 'forest_edge';

  const sunlit =
    sceneKey === 'pg_peur_wind_leaves' ||
    sceneKey === 'pg_peur_wide_eyes' ||
    sceneKey === 'pg_peur_hear_rustle' ||
    sceneKey === 'pg_peur_reach_adult_hand' ||
    sceneKey === 'pg_peur_adult_squirrel'
      ? interacted && sceneKey === 'pg_peur_adult_squirrel'
      : true;

  return (
    <g>
      <VillageBackdrop variant={backdropVariant} sunlit={sunlit} />

      {/* ======================================================= */}
      {/* JOIE                                                    */}
      {/* ======================================================= */}
      {sceneKey === 'pg_joie_fire_drum' && (
        <g>
          <g transform="translate(520, 345)">
            <VillageDrum scale={1} />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 245, y: [245, 200, 245, 215, 245] } : { x: 245, y: 245 }}
            transition={{ duration: 0.9 }}
            whileTap={{ scale: 0.96 }}
          >
            <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
            {!interacted && <TouchRing cx={60} cy={80} />}
          </motion.g>
          {interacted && (
            <SpeechBubble x={305} y={160} text="Youpi ! C’est la fête !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_joie_drum_crowns' && (
        <g>
          <g transform="translate(155, 245)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(515, 235)">
            <VillageFriend facing="left" tunicColor="#E07A2F" hairColor="#78350F" />
          </g>
          <g transform="translate(565, 365)">
            <FlowerCrown scale={0.95} />
          </g>
          <g transform="translate(635, 378)">
            <FlowerCrown scale={0.85} />
          </g>

          <g transform="translate(310, 358)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.14, 0.95, 1.08, 1] } : { scale: 1 }}
              transition={{ duration: 0.55 }}
              whileTap={{ scale: 0.92 }}
            >
              <VillageDrum scale={1.15} />
              {!interacted && <TouchRing cx={0} cy={-8} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 290, x: 310 }}
                animate={{ opacity: [0, 1, 1, 0], y: 200, x: 310 }}
                transition={{ duration: 1.2 }}
              >
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  fill="#B45309"
                  fontSize="24"
                  fontWeight="800"
                  fontFamily="Bricolage Grotesque, sans-serif"
                >
                  Boum-boum !
                </text>
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {sceneKey === 'pg_joie_dance_circle' && (
        <g>
          <g transform="translate(140, 235)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>
          <motion.g
            animate={interacted ? { x: 265, y: [242, 224, 242] } : { x: 240, y: 242 }}
            transition={{ duration: 0.7 }}
          >
            <PetitGuerrierCharacter mood="happy" holdingFlower={!interacted} />
          </motion.g>
          <g transform="translate(545, 225)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(630, 355)">
            <FruitBasket scale={0.9} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 525, y: 275, scale: 1.05 } : { x: 365, y: 295, scale: 1 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <YellowFlower scale={1.15} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={570} y={175} text="Merci pour cette belle fleur !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_joie_basket_laugh' && (
        <g>
          <g transform="translate(155, 238)">
            <motion.g animate={interacted ? { y: [0, -10, 0] } : { y: 0 }} transition={{ duration: 0.5 }}>
              <VillageFriend facing="right" tunicColor="#E07A2F" hairColor="#5B3A1E" />
            </motion.g>
          </g>
          <g transform="translate(275, 235)">
            <motion.g animate={interacted ? { y: [0, -14, 0] } : { y: 0 }} transition={{ duration: 0.55 }}>
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
            </motion.g>
          </g>
          <g transform="translate(530, 225)">
            <DruidessCharacter facing="left" />
          </g>

          <g transform="translate(435, 345)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FruitBasket scale={1.18} />
              {!interacted && <TouchRing cx={0} cy={5} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={385} y={160} text="Bravo ! Ha ha ha !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_joie_light_heart' && (
        <g>
          <g transform="translate(160, 238)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>
          <g transform="translate(530, 238)">
            <VillageFriend facing="left" tunicColor="#DC2626" hairColor="#78350F" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 340, y: [232, 200, 232] } : { x: 340, y: 232 }}
            transition={{ duration: 0.8 }}
            whileTap={{ scale: 0.96 }}
          >
            <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
            {!interacted && <TouchRing cx={60} cy={78} />}
          </motion.g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 215, x: 400, scale: 0.6 }}
                animate={{ opacity: [0, 1, 1, 0], y: 135, x: 400, scale: 1.25 }}
                transition={{ duration: 1.4 }}
              >
                <HeartBadge color="#F59E0B" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {sceneKey === 'pg_joie_wake_morning' && (
        <g>
          <g transform="translate(340, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -12, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={168} text="Bonjour beau soleil !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_joie_crown_wear' && (
        <g>
          <g transform="translate(195, 240)">
            <VillageFriend facing="right" tunicColor="#E07A2F" />
          </g>
          <g transform="translate(360, 238)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 420, y: 236, scale: 1.15 } : { x: 295, y: 292, scale: 1 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <FlowerCrown scale={0.9} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={420} y={162} text="Oh ! Comme elle brille !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_joie_clap_circle' && (
        <g>
          <g transform="translate(180, 238)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>
          <g transform="translate(515, 238)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(340, 236)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={160} text="Bravo ! Clap, clap, clap !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_joie_evening_lantern' && (
        <g>
          <g transform="translate(340, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.95 }}>
            <g transform="translate(220, 265)">
              <VillageLantern lit={interacted} scale={1.05} />
            </g>
            <g transform="translate(570, 265)">
              <VillageLantern lit={interacted} scale={1.05} />
            </g>
            {!interacted && <TouchRing cx={570} cy={275} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={168} text="Les belles lanternes dorées !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_joie_friends_hug' && (
        <g>
          <motion.g animate={{ x: interacted ? 265 : 205, y: 240 }} transition={{ duration: 0.5 }}>
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </motion.g>
          <motion.g animate={{ x: interacted ? 430 : 495, y: 240 }} transition={{ duration: 0.5 }}>
            <VillageFriend facing="left" tunicColor="#E07A2F" />
          </motion.g>
          <g transform="translate(345, 236)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={162} text="Quelle belle fête ensemble !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* TRISTESSE                                               */}
      {/* ======================================================= */}
      {sceneKey === 'pg_tristesse_lost_shield' && (
        <g>
          <g transform="translate(185, 240)">
            <PetitGuerrierCharacter mood={interacted ? 'sad' : 'calm'} />
          </g>

          {/* Rolling shield disappearing behind tall grass */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: 580, y: 382, rotate: 240, opacity: 0.15 }
                : { x: 350, y: 375, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            whileTap={{ scale: 0.95 }}
          >
            <WoodenShield scale={0.95} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          <TallGrassCluster x={580} y={375} scale={1.15} />

          {interacted && (
            <SpeechBubble x={255} y={180} text="Oh non… mon bouclier !" tone="gentle" />
          )}
        </g>
      )}

      {sceneKey === 'pg_tristesse_stone_tear' && (
        <g>
          {/* Smooth grey stone */}
          <ellipse cx="385" cy="396" rx="74" ry="26" fill="#94A3B8" stroke="#64748B" strokeWidth="3" />

          <g transform="translate(325, 244)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, 4, 2] } : { y: 0 }}
              transition={{ duration: 0.6 }}
              whileTap={{ scale: 0.97 }}
            >
              <PetitGuerrierCharacter mood="crying" sitting />
              {!interacted && <TouchRing cx={60} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={385} y={185} text="Snif… mon bouclier me manque." tone="gentle" />
          )}
        </g>
      )}

      {sceneKey === 'pg_tristesse_bard_dog' && (
        <g>
          <g transform="translate(155, 222)">
            <OldBardCharacter facing="right" />
          </g>
          <g transform="translate(315, 242)">
            <PetitGuerrierCharacter mood={interacted ? 'calm' : 'sad'} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 405, y: 318 } : { x: 495, y: 325 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
            whileTap={{ scale: 0.95 }}
          >
            <FluffyDog facing="left" />
            {!interacted && <TouchRing cx={38} cy={30} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={380} y={175} text="Un gros câlin tout doux…" tone="gentle" />
          )}
        </g>
      )}

      {sceneKey === 'pg_tristesse_bush_found' && (
        <g>
          <g transform="translate(160, 240)">
            <PetitGuerrierCharacter mood="sad" />
          </g>
          <g transform="translate(350, 242)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>

          {/* Shield hidden behind leafy bush */}
          <motion.g
            animate={interacted ? { x: 540, y: 318, scale: 1.05 } : { x: 540, y: 368, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 170, damping: 14 }}
          >
            <WoodenShield scale={0.95} />
          </motion.g>

          {/* Bush to tap */}
          <g transform="translate(540, 365)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: 18, scale: 0.9 } : { y: 0, scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <circle cx="-32" cy="14" r="32" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="32" cy="14" r="32" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="0" cy="-2" r="36" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
              {!interacted && <TouchRing cx={0} cy={4} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={430} y={180} text="Regarde ! Il était là !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_tristesse_gentle_smile' && (
        <g>
          <g transform="translate(170, 238)">
            <OldBardCharacter facing="right" />
          </g>
          <g transform="translate(515, 242)">
            <VillageFriend facing="left" tunicColor="#2563EB" />
          </g>
          <g transform="translate(465, 326)">
            <FluffyDog facing="left" />
          </g>

          <g transform="translate(335, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
              whileTap={{ scale: 0.96 }}
            >
              <PetitGuerrierCharacter
                mood={interacted ? 'happy' : 'calm'}
                holdingShield={interacted}
              />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={395} y={170} text="Merci mes amis !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_tristesse_play_meadow' && (
        <g>
          <g transform="translate(245, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 485, y: 372, rotate: 360 } : { x: 410, y: 372, rotate: 0 }}
            transition={{ duration: 0.9 }}
          >
            <WoodenShield scale={0.95} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={385} y={172} text="Youhou, il roule vite !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tristesse_look_tall_grass' && (
        <g>
          <g transform="translate(230, 242)">
            <PetitGuerrierCharacter mood="sad" />
          </g>
          <g transform="translate(500, 368)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { rotate: [-6, 6, -4, 0] } : { rotate: 0 }}
            >
              <TallGrassCluster x={0} y={0} scale={1.25} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={355} y={180} text="Je ne le trouve pas…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_tristesse_bard_song' && (
        <g>
          <g transform="translate(235, 242)">
            <PetitGuerrierCharacter mood={interacted ? 'calm' : 'sad'} sitting />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 445 : 520, y: 222 }}
            transition={{ type: 'spring', stiffness: 130, damping: 14 }}
          >
            <OldBardCharacter facing="left" />
            {!interacted && <TouchRing cx={60} cy={72} />}
          </motion.g>
          {interacted && <SpeechBubble x={465} y={168} text="Veux-tu qu’on cherche ensemble ?" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_tristesse_friend_searches' && (
        <g>
          <g transform="translate(205, 242)">
            <PetitGuerrierCharacter mood="calm" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 465 : 365, y: 242 }}
            transition={{ type: 'spring', stiffness: 140, damping: 14 }}
          >
            <VillageFriend facing="right" tunicColor="#2563EB" />
            {!interacted && <TouchRing cx={55} cy={72} />}
          </motion.g>
          {interacted && <SpeechBubble x={495} y={170} text="Allons voir près du buisson !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tristesse_shield_home' && (
        <g>
          <g transform="translate(190, 242)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>
          <g transform="translate(505, 326)">
            <FluffyDog facing="left" />
          </g>
          <g transform="translate(340, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood="happy" holdingShield />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={395} y={168} text="Merci pour votre soutien !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* COLÈRE                                                  */}
      {/* ======================================================= */}
      {sceneKey === 'pg_colere_apple_crate' && (
        <g>
          {/* Wooden crate */}
          <g transform="translate(430, 310)">
            <rect x="0" y="0" width="96" height="86" rx="8" fill="#C99B63" stroke="#78350F" strokeWidth="3" />
            <line x1="0" y1="28" x2="96" y2="28" stroke="#78350F" strokeWidth="2.5" />
            <line x1="0" y1="58" x2="96" y2="58" stroke="#78350F" strokeWidth="2.5" />
          </g>

          <g transform="translate(275, 242)">
            <PetitGuerrierCharacter mood={interacted ? 'angry' : 'calm'} />
          </g>

          {/* Big red apple rolling far away when tapped */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: 660, y: 392, rotate: 320 }
                : { x: 478, y: 292, rotate: 0 }
            }
            transition={{ duration: 0.9, ease: 'easeOut' }}
            whileTap={{ scale: 0.95 }}
          >
            <RedApple scale={1.1} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
        </g>
      )}

      {sceneKey === 'pg_colere_fists_red' && (
        <g>
          <g transform="translate(625, 395)">
            <RedApple scale={0.9} />
          </g>

          <g transform="translate(335, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: [0, -6, 6, -4, 0] } : { x: 0 }}
              transition={{ duration: 0.45 }}
              whileTap={{ scale: 0.96 }}
            >
              <PetitGuerrierCharacter mood="angry" />
              {!interacted && <TouchRing cx={60} cy={70} />}
            </motion.g>
          </g>

          {interacted && (
            <g transform="translate(455, 195)">
              <AngerCloud scale={0.95} />
            </g>
          )}
        </g>
      )}

      {sceneKey === 'pg_colere_stomp_breathe' && (
        <g>
          <g transform="translate(335, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 2, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
              whileTap={{ scale: 0.96 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'calm' : 'angry'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>

          {interacted && (
            <g>
              {/* Gentle wind swirls */}
              <motion.g
                initial={{ opacity: 0, x: 445, y: 285 }}
                animate={{ opacity: [0, 1, 0], x: 585, y: 270 }}
                transition={{ duration: 1.2 }}
              >
                <path
                  d="M 0 0 Q 32 -12 58 0 Q 74 8 64 18"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M -10 14 Q 24 6 48 16"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.g>
              <SpeechBubble x={395} y={175} text="Je suis fâché ! Ouuuf…" tone="gentle" />
            </g>
          )}
        </g>
      )}

      {sceneKey === 'pg_colere_cloud_flies' && (
        <g>
          <g transform="translate(335, 240)">
            <PetitGuerrierCharacter mood={interacted ? 'calm' : 'angry'} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: 690, y: 70, opacity: 0, scale: 0.5 }
                : { x: 445, y: 175, opacity: 1, scale: 1.1 }
            }
            transition={{ duration: 1.3, ease: 'easeInOut' }}
          >
            <AngerCloud scale={1.1} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={395} y={175} text="Ouf… ça va déjà mieux !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_colere_share_apple' && (
        <g>
          <g transform="translate(230, 238)">
            <PetitGuerrierCharacter mood="happy" holdingApple={interacted} />
          </g>
          <g transform="translate(465, 240)">
            <VillageFriend facing="left" tunicColor="#2563EB" holdingApple={interacted} />
          </g>

          {!interacted && (
            <g transform="translate(395, 360)">
              <motion.g
                onClick={onTrigger}
                className="cursor-pointer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
              >
                <RedApple scale={1.2} />
                <TouchRing cx={0} cy={0} />
              </motion.g>
            </g>
          )}

          {interacted && (
            <g>
              <SpeechBubble x={395} y={170} text="Tiens, moitié pour toi !" tone="warm" />
              <g transform="translate(365, 358)">
                <RedApple scale={0.9} halved />
              </g>
              <g transform="translate(425, 358)">
                <RedApple scale={0.9} halved />
              </g>
            </g>
          )}
        </g>
      )}

      {sceneKey === 'pg_colere_tall_crate_reach' && (
        <g>
          <g transform="translate(445, 305)">
            <rect x="0" y="0" width="96" height="90" rx="8" fill="#C99B63" stroke="#78350F" strokeWidth="3" />
          </g>
          <g transform="translate(492, 286)">
            <RedApple scale={1.1} />
          </g>
          <g transform="translate(295, 242)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: -12 } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={395} y={175} text="Oh, la belle pomme rouge !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_colere_roll_far' && (
        <g>
          <g transform="translate(220, 242)">
            <PetitGuerrierCharacter mood="angry" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 660, y: 396, rotate: 300 } : { x: 465, y: 390, rotate: 0 }}
            transition={{ duration: 0.85 }}
          >
            <RedApple scale={1.05} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={355} y={178} text="Elle est allée trop loin !" tone="loud" />}
        </g>
      )}

      {sceneKey === 'pg_colere_words_not_hit' && (
        <g>
          <g transform="translate(455, 315)">
            <rect x="0" y="0" width="88" height="80" rx="8" fill="#C99B63" stroke="#78350F" strokeWidth="3" />
          </g>
          <g transform="translate(260, 242)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood={interacted ? 'calm' : 'angry'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={355} y={175} text="Je dis avec des mots !" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_colere_pick_calm' && (
        <g>
          <motion.g animate={{ x: interacted ? 410 : 255, y: 242 }} transition={{ duration: 0.8 }}>
            <PetitGuerrierCharacter mood="calm" />
          </motion.g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 525, y: 326, scale: 1 } : { x: 565, y: 394, scale: 1.05 }}
          >
            <RedApple scale={1.1} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={450} y={175} text="Tout doucement…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_colere_two_halves_smile' && (
        <g>
          <g transform="translate(245, 240)">
            <PetitGuerrierCharacter mood="happy" holdingApple />
          </g>
          <g transform="translate(465, 240)">
            <VillageFriend facing="left" tunicColor="#2563EB" holdingApple />
          </g>
          <g transform="translate(345, 240)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <rect x="-100" y="0" width="320" height="150" fill="transparent" />
              {!interacted && <TouchRing cx={55} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={168} text="C’est bon de partager !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* PEUR                                                    */}
      {/* ======================================================= */}
      {sceneKey === 'pg_peur_wind_leaves' && (
        <g>
          <g transform="translate(215, 242)">
            <PetitGuerrierCharacter mood={interacted ? 'scared' : 'calm'} />
          </g>

          {/* Shaking leaves at edge of forest */}
          <g transform="translate(570, 295)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { rotate: [-6, 8, -6, 4, 0] } : { rotate: 0 }}
              transition={{ duration: 0.7 }}
            >
              <circle cx="-20" cy="0" r="24" fill="#15803D" stroke="#14532D" strokeWidth="2.5" />
              <circle cx="18" cy="4" r="22" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
              <circle cx="0" cy="-16" r="24" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={560} y={205} text="Frou-frou… crac !" tone="loud" />
          )}
        </g>
      )}

      {sceneKey === 'pg_peur_wide_eyes' && (
        <g>
          <g transform="translate(335, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: [0, -3, 3, -2, 0] } : { x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PetitGuerrierCharacter mood="scared" />
              {!interacted && <TouchRing cx={60} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={395} y={175} text="J’ai un peu peur…" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_peur_adult_squirrel' && (
        <g>
          <g transform="translate(155, 212)">
            <VillageAdult facing="right" />
          </g>
          <g transform="translate(245, 238)">
            <PetitGuerrierCharacter mood={interacted ? 'safe' : 'scared'} />
          </g>

          {/* Squirrel peeking out when bush is tapped */}
          <motion.g
            animate={interacted ? { x: 500, y: 315, scale: 1.05 } : { x: 545, y: 335, scale: 0.7 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          >
            <SquirrelCharacter facing="left" />
          </motion.g>

          <g transform="translate(570, 330)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: 18, scale: 0.9 } : { x: 0, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <circle cx="-26" cy="14" r="28" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="24" cy="14" r="26" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="32" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={345} y={165} text="Oh ! C’est juste un écureuil !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_peur_squirrel_sun' && (
        <g>
          <g transform="translate(220, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 700, y: 265 } : { x: 485, y: 325 }}
            transition={{ duration: 0.9, ease: 'easeIn' }}
          >
            <SquirrelCharacter facing="right" />
            {!interacted && <TouchRing cx={35} cy={30} />}
          </motion.g>
        </g>
      )}

      {sceneKey === 'pg_peur_safe_village' && (
        <g>
          <g transform="translate(185, 212)">
            <VillageAdult facing="right" />
          </g>
          <g transform="translate(515, 240)">
            <VillageFriend facing="left" tunicColor="#D97706" hairColor="#5B3A1E" />
          </g>

          <g transform="translate(335, 236)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -12, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
              whileTap={{ scale: 0.96 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'safe'} holdingShield />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={395} y={165} text="Je suis en sécurité !" tone="warm" />
          )}
        </g>
      )}

      {sceneKey === 'pg_peur_quiet_square' && (
        <g>
          <g transform="translate(260, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={{ x: interacted ? 75 : 0 }}
              transition={{ duration: 0.7 }}
            >
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={395} y={172} text="Belle promenade au village !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_peur_hear_rustle' && (
        <g>
          <g transform="translate(215, 242)">
            <PetitGuerrierCharacter mood="scared" />
          </g>
          <g transform="translate(570, 325)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { rotate: [-5, 5, -5, 0] } : { rotate: 0 }}
              transition={{ duration: 0.6 }}
            >
              <circle cx="-26" cy="14" r="28" fill="#1E5C3D" />
              <circle cx="24" cy="14" r="26" fill="#1E5C3D" />
              <circle cx="0" cy="0" r="32" fill="#2F855A" />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={555} y={225} text="Frou-frou !" tone="loud" />}
        </g>
      )}

      {sceneKey === 'pg_peur_reach_adult_hand' && (
        <g>
          <g transform="translate(195, 212)">
            <VillageAdult facing="right" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 280 : 340, y: 240 }}
            transition={{ type: 'spring', stiffness: 130, damping: 14 }}
          >
            <PetitGuerrierCharacter mood={interacted ? 'safe' : 'scared'} />
            {!interacted && <TouchRing cx={60} cy={72} />}
          </motion.g>
          {interacted && <SpeechBubble x={345} y={168} text="Je tiens ta main !" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_peur_acorn_laugh' && (
        <g>
          <g transform="translate(230, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(495, 325)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
            >
              <SquirrelCharacter facing="left" />
              {!interacted && <TouchRing cx={35} cy={30} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={395} y={172} text="Hi hi ! Il avait un gros gland !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_peur_brave_walk' && (
        <g>
          <g transform="translate(175, 212)">
            <VillageAdult facing="right" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 410 : 320, y: 238 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          >
            <PetitGuerrierCharacter mood="happy" holdingShield />
            {!interacted && <TouchRing cx={60} cy={72} />}
          </motion.g>
          {interacted && <SpeechBubble x={465} y={165} text="Je suis courageux !" tone="warm" />}
        </g>
      )}
    </g>
  );
}

function HeartBadge({ color }: { color: string }) {
  return (
    <g>
      <path
        d="M 0 18 C 0 18, -22 4, -22 -9 C -22 -17, -15 -22, -8 -22 C -4 -22, -1 -19, 0 -17 C 1 -19, 4 -22, 8 -22 C 15 -22, 22 -17, 22 -9 C 22 4, 0 18, 0 18 Z"
        fill={color}
      />
    </g>
  );
}
