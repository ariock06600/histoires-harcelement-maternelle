import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PetitWarriorSceneKey } from '../../types';
import {
  BlanketFort,
  BreadBasket,
  DruidessCharacter,
  FireflyDot,
  FluffyDog,
  HeartPebble,
  LadybugProp,
  OldBardCharacter,
  PetitGuerrierCharacter,
  PicnicBasket,
  RainbowArc,
  RainCloudProp,
  RiverStream,
  SongBird,
  VillageBackdrop,
  VillageFriend,
  VillageLantern,
  WarmScarf,
  WarmTeaCup,
  WoodenPlank,
  WoodenShield,
} from './PetitWarriorAssets';
import { SpeechBubble } from './StoryAssets';

interface Props {
  sceneKey: PetitWarriorSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
  HeartBadge: React.ComponentType<{ color: string }>;
}

export function PetitWarriorMoreScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
  HeartBadge,
}: Props) {
  const isDecu = sceneKey.startsWith('pg_decu_');
  const isFier = sceneKey.startsWith('pg_fier_');
  const isCalme = sceneKey.startsWith('pg_calme_');
  const isTendresse = sceneKey.startsWith('pg_tendresse_');
  const isEmerveille = sceneKey.startsWith('pg_emerveille_');

  const isDuskScene =
    sceneKey === 'pg_emerveille_dusk_glow' ||
    sceneKey === 'pg_emerveille_firefly_dance' ||
    sceneKey === 'pg_emerveille_friends_gaze' ||
    sceneKey === 'pg_emerveille_count_lights' ||
    sceneKey === 'pg_emerveille_starry_sky' ||
    sceneKey === 'pg_emerveille_curious_eyes';

  const isRainScene =
    sceneKey === 'pg_decu_rain_clouds' ||
    sceneKey === 'pg_decu_heavy_sigh' ||
    sceneKey === 'pg_decu_drop_basket' ||
    sceneKey === 'pg_decu_druidess_listens' ||
    sceneKey === 'pg_decu_words_disappointed';

  const backdropVariant = isDuskScene
    ? 'dusk_meadow'
    : isRainScene
      ? 'rainy_village'
      : isFier || isCalme
        ? 'river_crossing'
        : isTendresse
          ? 'cozy_evening'
          : isDecu
            ? 'campfire'
            : isEmerveille
              ? 'meadow_tall_grass'
              : 'campfire';

  return (
    <g>
      <VillageBackdrop variant={backdropVariant} sunlit={!isRainScene && !isDuskScene} />

      {/* ======================================================= */}
      {/* DÉÇU (NOUVELLE ÉMOTION NÉGATIVE)                        */}
      {/* ======================================================= */}
      {sceneKey === 'pg_decu_picnic_plan' && (
        <g>
          <g transform="translate(260, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 460, y: [350, 336, 350] } : { x: 460, y: 350 }}
            transition={{ duration: 0.6 }}
          >
            <PicnicBasket scale={1.15} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={380} y={175} text="Chouette, un pique-nique !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_decu_rain_clouds' && (
        <g>
          <g transform="translate(270, 248)">
            <PetitGuerrierCharacter mood={interacted ? 'sad' : 'calm'} />
          </g>
          <g transform="translate(460, 358)">
            <PicnicBasket scale={1} />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 400, y: 95, scale: 1.15 } : { x: 400, y: 82, scale: 1 }}
          >
            <RainCloudProp raining={interacted} scale={1.35} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={335} y={185} text="Oh non… il pleut !" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_decu_heavy_sigh' && (
        <g>
          <g transform="translate(300, 92)">
            <RainCloudProp raining scale={1.2} />
          </g>
          <g transform="translate(540, 96)">
            <RainCloudProp raining scale={1.05} />
          </g>
          <g transform="translate(340, 245)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, 4, 0] } : { y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <PetitGuerrierCharacter mood="sad" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={185} text="Ouuuf… je suis déçu." tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_decu_drop_basket' && (
        <g>
          <g transform="translate(240, 245)">
            <PetitGuerrierCharacter mood="sad" sitting />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 455, y: 372, rotate: -4 } : { x: 455, y: 365, rotate: 0 }}
          >
            <PicnicBasket scale={1.05} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={355} y={190} text="C’est tout mouillé dehors…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_decu_druidess_listens' && (
        <g>
          <g transform="translate(230, 242)">
            <PetitGuerrierCharacter mood={interacted ? 'calm' : 'sad'} sitting />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 430, y: 222 } : { x: 495, y: 222 }}
            transition={{ type: 'spring', stiffness: 130, damping: 14 }}
          >
            <DruidessCharacter facing="left" />
            {!interacted && <TouchRing cx={60} cy={75} />}
          </motion.g>
          {interacted && <SpeechBubble x={465} y={165} text="Je t’écoute, Petit-Guerrier." tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_decu_words_disappointed' && (
        <g>
          <g transform="translate(465, 222)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(245, 240)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood={interacted ? 'calm' : 'sad'} />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={305} y={172} text="Je suis déçu de la pluie !" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_decu_lantern_idea' && (
        <g>
          <g transform="translate(215, 240)">
            <PetitGuerrierCharacter mood={interacted ? 'happy' : 'calm'} />
          </g>
          <g transform="translate(465, 238)">
            <VillageFriend facing="left" tunicColor="#2563EB" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 435, y: 270, scale: 1.2 } : { x: 435, y: 278, scale: 1 }}
          >
            <VillageLantern lit={interacted} scale={1.15} />
            {!interacted && <TouchRing cx={0} cy={10} />}
          </motion.g>
          {interacted && <SpeechBubble x={495} y={170} text="Et une cabane au sec ?" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_decu_blanket_fort' && (
        <g>
          <g transform="translate(400, 268)">
            <BlanketFort lit={interacted} scale={1.1} />
          </g>
          <g transform="translate(220, 248)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(500, 248)">
            <VillageFriend facing="left" tunicColor="#D97706" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: 400, y: 222 }}
            whileTap={{ scale: 0.94 }}
          >
            <VillageLantern lit={interacted} scale={1.1} />
            {!interacted && <TouchRing cx={0} cy={12} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={138} text="Quelle belle cabane !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_decu_share_cakes' && (
        <g>
          <g transform="translate(400, 265)">
            <BlanketFort lit scale={1.08} />
          </g>
          <g transform="translate(245, 246)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(465, 246)">
            <VillageFriend facing="left" tunicColor="#2563EB" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 400, y: [365, 348, 365] } : { x: 400, y: 365 }}
            transition={{ duration: 0.55 }}
          >
            <PicnicBasket scale={1.1} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={160} text="Miam ! Bon pique-nique !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_decu_rain_passes' && (
        <g>
          <g transform="translate(210, 242)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>
          <g transform="translate(520, 224)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(340, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={395} y={165} text="Une belle idée ensemble !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* FIER                                                    */}
      {/* ======================================================= */}
      {sceneKey === 'pg_fier_river_gap' && (
        <g>
          <RiverStream />
          <g transform="translate(180, 240)">
            <PetitGuerrierCharacter mood="calm" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 295, y: 365, scale: 1.05 } : { x: 295, y: 365, scale: 1 }}
          >
            <WoodenPlank width={110} />
            <g transform="translate(8, -16)">
              <WoodenPlank width={110} />
            </g>
            {!interacted && <TouchRing cx={55} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={340} y={180} text="Je vais poser un joli pont !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_heavy_planks' && (
        <g>
          <RiverStream />
          <g transform="translate(245, 242)">
            <PetitGuerrierCharacter mood={interacted ? 'happy' : 'calm'} />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 350, y: 330, rotate: -6 } : { x: 310, y: 365, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          >
            <WoodenPlank width={120} />
            {!interacted && <TouchRing cx={60} cy={8} />}
          </motion.g>
          {interacted && <SpeechBubble x={365} y={180} text="Hisséo ! Bien droit !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_measure_try' && (
        <g>
          <RiverStream />
          <g transform="translate(220, 240)">
            <PetitGuerrierCharacter mood="calm" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 380, y: 350 } : { x: 355, y: 362 }}
          >
            <WoodenPlank width={135} />
            <g transform="translate(20, 20)">
              <WoodenPlank width={135} />
            </g>
            {!interacted && <TouchRing cx={70} cy={12} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={185} text="Encore une planche…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_fier_wobble_retry' && (
        <g>
          <RiverStream />
          <motion.g
            animate={interacted ? { x: 385, y: 352, rotate: 0 } : { x: 355, y: 385, rotate: -18 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <WoodenPlank width={130} />
          </motion.g>
          <g transform="translate(235, 242)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood={interacted ? 'happy' : 'calm'} />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={320} y={175} text="Je respire et je réessaye !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_steady_bridge' && (
        <g>
          <RiverStream />
          <g transform="translate(260, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 365, y: 342, scale: 1.04 } : { x: 365, y: 342, scale: 1 }}
          >
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${i * 34}, 0)`}>
                <rect x="0" y="0" width="30" height="58" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
              </g>
            ))}
            {!interacted && <TouchRing cx={68} cy={28} />}
          </motion.g>
          {interacted && <SpeechBubble x={420} y={180} text="Clic, clac ! Tout solide !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_stand_tall' && (
        <g>
          <RiverStream />
          <g transform="translate(365, 342)">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${i * 34}, 0)`}>
                <rect x="0" y="0" width="30" height="58" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
              </g>
            ))}
          </g>
          <g transform="translate(260, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={340} y={165} text="Je suis fier de moi !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_cheer_friends' && (
        <g>
          <RiverStream />
          <g transform="translate(365, 342)">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${i * 34}, 0)`}>
                <rect x="0" y="0" width="30" height="58" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
              </g>
            ))}
          </g>
          <g transform="translate(245, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(520, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <VillageFriend facing="left" tunicColor="#2563EB" />
              {!interacted && <TouchRing cx={55} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={495} y={168} text="Bravo Petit-Guerrier !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_help_cross' && (
        <g>
          <RiverStream />
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 370, y: 342 } : { x: 370, y: 342 }}
          >
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${i * 34}, 0)`}>
                <rect x="0" y="0" width="30" height="58" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
              </g>
            ))}
            {!interacted && <TouchRing cx={68} cy={28} />}
          </motion.g>
          <motion.g animate={{ x: interacted ? 410 : 270, y: 232 }} transition={{ duration: 0.9 }}>
            <PetitGuerrierCharacter mood="happy" />
          </motion.g>
          <motion.g animate={{ x: interacted ? 510 : 185, y: 235 }} transition={{ duration: 0.9 }}>
            <VillageFriend facing="right" tunicColor="#E07A2F" />
          </motion.g>
          {interacted && <SpeechBubble x={450} y={165} text="Passe avec moi !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_fier_proud_heart' && (
        <g>
          <RiverStream />
          <g transform="translate(340, 238)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.95 }}>
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={90} />}
            </motion.g>
          </g>
          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 240, x: 400, scale: 0.6 }}
                animate={{ opacity: [0, 1, 1, 0], y: 150, x: 400, scale: 1.3 }}
                transition={{ duration: 1.3 }}
              >
                <HeartBadge color="#B45309" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {sceneKey === 'pg_fier_village_salute' && (
        <g>
          <RiverStream />
          <g transform="translate(520, 238)">
            <VillageFriend facing="left" tunicColor="#2563EB" />
          </g>
          <g transform="translate(190, 238)">
            <VillageFriend facing="right" tunicColor="#D97706" />
          </g>
          <g transform="translate(340, 235)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -15, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={160} text="Hourra pour nos efforts !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* CALME                                                   */}
      {/* ======================================================= */}
      {sceneKey === 'pg_calme_busy_square' && (
        <g>
          <RiverStream />
          <g transform="translate(170, 240)">
            <VillageFriend facing="right" tunicColor="#E07A2F" />
          </g>
          <g transform="translate(520, 240)">
            <VillageFriend facing="left" tunicColor="#DC2626" />
          </g>
          <g transform="translate(340, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: 45 } : { x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'calm' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={170} text="Un peu de calme fera du bien…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_walk_river' && (
        <g>
          <RiverStream />
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 280 : 140, y: 240 }}
            transition={{ type: 'spring', stiffness: 110, damping: 15 }}
          >
            <PetitGuerrierCharacter mood="calm" />
            {!interacted && <TouchRing cx={60} cy={72} />}
          </motion.g>
          {interacted && <SpeechBubble x={340} y={175} text="L’eau coule tout doucement…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_sit_moss' && (
        <g>
          <RiverStream />
          <ellipse cx="330" cy="390" rx="70" ry="22" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
          <g transform="translate(270, 242)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood="calm" sitting />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={335} y={180} text="Que cette mousse est douce…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_slow_breath' && (
        <g>
          <RiverStream />
          <g transform="translate(335, 242)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={{ repeat: interacted ? 2 : 0, duration: 1.4 }}
            >
              <PetitGuerrierCharacter mood="calm" sitting />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && (
            <motion.circle
              cx="395"
              cy="315"
              r="76"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              initial={{ scale: 0.7, opacity: 0.8 }}
              animate={{ scale: 1.25, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
          {interacted && <SpeechBubble x={395} y={175} text="J’inspire… et je souffle…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_watch_clouds' && (
        <g>
          <RiverStream />
          <g transform="translate(335, 246)">
            <PetitGuerrierCharacter mood="calm" sitting />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 520, y: 92 } : { x: 260, y: 92 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          >
            <ellipse cx="0" cy="0" rx="56" ry="24" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2.5" />
            <circle cx="-22" cy="-12" r="22" fill="#FFFFFF" />
            <circle cx="16" cy="-14" r="24" fill="#FFFFFF" />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={175} text="Comme des moutons blancs…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_listen_birds' && (
        <g>
          <RiverStream />
          <g transform="translate(230, 244)">
            <PetitGuerrierCharacter mood="calm" sitting />
          </g>
          {/* Branch with singing bird */}
          <path d="M 480 210 Q 590 190 790 215" fill="none" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 560, y: [182, 172, 182] } : { x: 560, y: 182 }}
            transition={{ duration: 0.7 }}
          >
            <SongBird scale={1.15} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={545} y={120} text="Cui-cui ! Tout doux…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_water_ripples' && (
        <g>
          <RiverStream />
          <g transform="translate(215, 242)">
            <PetitGuerrierCharacter mood="calm" sitting />
          </g>
          <g transform="translate(500, 385)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <ellipse cx="0" cy="0" rx="75" ry="26" fill="transparent" />
              <ellipse
                cx="0"
                cy="0"
                rx={interacted ? 68 : 26}
                ry={interacted ? 22 : 10}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                opacity="0.85"
              />
              {interacted && (
                <ellipse cx="0" cy="0" rx="40" ry="13" fill="none" stroke="#BAE6FD" strokeWidth="2.5" />
              )}
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={495} y={240} text="Ploc… de jolis ronds !" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_puppy_naps' && (
        <g>
          <RiverStream />
          <g transform="translate(305, 244)">
            <PetitGuerrierCharacter mood="calm" sitting />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 375, y: 325 } : { x: 455, y: 325 }}
            transition={{ type: 'spring', stiffness: 130, damping: 14 }}
          >
            <FluffyDog facing="left" />
            {!interacted && <TouchRing cx={38} cy={32} />}
          </motion.g>
          {interacted && <SpeechBubble x={410} y={180} text="Zzz… tout contre moi…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_calme_soft_smile' && (
        <g>
          <RiverStream />
          <g transform="translate(335, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -6, 0] } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'safe' : 'calm'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 230, x: 395 }}
                animate={{ opacity: [0, 1, 1, 0], y: 155, x: 395 }}
                transition={{ duration: 1.3 }}
              >
                <HeartBadge color="#0284C7" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {sceneKey === 'pg_calme_peace_inside' && (
        <g>
          <RiverStream />
          <g transform="translate(465, 326)">
            <FluffyDog facing="left" />
          </g>
          <g transform="translate(330, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'happy' : 'calm'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={395} y={168} text="Mon cœur est tout apaisé !" tone="gentle" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* TENDRESSE                                                */}
      {/* ======================================================= */}
      {sceneKey === 'pg_tendresse_chilly_wind' && (
        <g>
          <g transform="translate(330, 240)">
            <PetitGuerrierCharacter mood="calm" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 540, y: 265, rotate: 16 } : { x: 480, y: 265, rotate: 0 }}
            transition={{ duration: 0.9 }}
          >
            <ellipse cx="0" cy="0" rx="18" ry="8" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
            <ellipse cx="32" cy="-22" rx="14" ry="7" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
            {!interacted && <TouchRing cx={12} cy={-8} />}
          </motion.g>
          {interacted && <SpeechBubble x={390} y={175} text="Une petite brise du soir…" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_puppy_yawn' && (
        <g>
          <ellipse cx="400" cy="378" rx="68" ry="22" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 362, y: [315, 305, 315] } : { x: 362, y: 315 }}
          >
            <FluffyDog facing="right" />
            {!interacted && <TouchRing cx={38} cy={32} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={210} text="Ouaaah… un petit câlin ?" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_gentle_pet' && (
        <g>
          <g transform="translate(425, 326)">
            <FluffyDog facing="left" />
          </g>
          <g transform="translate(290, 242)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood="happy" sitting />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 265, x: 430 }}
                animate={{ opacity: [0, 1, 1, 0], y: 185, x: 430 }}
                transition={{ duration: 1.3 }}
              >
                <HeartBadge color="#DB2777" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {sceneKey === 'pg_tendresse_bard_cold' && (
        <g>
          <g transform="translate(220, 242)">
            <PetitGuerrierCharacter mood="calm" />
          </g>
          <g transform="translate(480, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: [0, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <OldBardCharacter facing="left" />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={530} y={168} text="Brrr… le soir est frais !" tone="gentle" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_bring_scarf' && (
        <g>
          <g transform="translate(215, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(495, 224)">
            <OldBardCharacter facing="left" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 552, y: 292, scale: 1.05 } : { x: 380, y: 318, scale: 1.15 }}
            transition={{ type: 'spring', stiffness: 140, damping: 14 }}
          >
            <WarmScarf />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          {interacted && <SpeechBubble x={545} y={168} text="Oh merci ! Quelle douceur !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_warm_tea' && (
        <g>
          <g transform="translate(210, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(495, 224)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(405, 348)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.94 }}>
              <WarmTeaCup steaming={interacted} scale={1.15} />
              <g transform="translate(52, 6)">
                <WarmTeaCup steaming={interacted} scale={1.05} />
              </g>
              {!interacted && <TouchRing cx={24} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={430} y={180} text="Mmm… bonne tisane au miel !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_druidess_smile' && (
        <g>
          <g transform="translate(230, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(475, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
            >
              <DruidessCharacter facing="left" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={530} y={165} text="Tu as un cœur si tendre !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_group_hug' && (
        <g>
          <motion.g
            animate={{ x: interacted ? 255 : 195, y: 242 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </motion.g>
          <motion.g
            animate={{ x: interacted ? 430 : 495, y: 242 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <VillageFriend facing="left" tunicColor="#E07A2F" />
          </motion.g>
          <g transform="translate(340, 238)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={165} text="Gros câlin tout doux !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_warm_hearts' && (
        <g>
          <g transform="translate(340, 238)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(400, 172)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.3, 1.1] } : { scale: 1 }}
            >
              <HeartBadge color="#DB2777" />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={115} text="Je vous aime très fort !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_tendresse_sweet_evening' && (
        <g>
          <g transform="translate(215, 224)">
            <OldBardCharacter facing="right" />
          </g>
          <g transform="translate(505, 326)">
            <FluffyDog facing="left" />
          </g>
          <g transform="translate(345, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={405} y={168} text="Douce soirée à tous !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* ÉMERVEILLÉ                                              */}
      {/* ======================================================= */}
      {sceneKey === 'pg_emerveille_after_rain' && (
        <g>
          <g transform="translate(335, 240)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { scale: 1.18 } : { scale: 1 }}
          >
            <circle cx="675" cy="78" r="46" fill="#FDE047" opacity={interacted ? 1 : 0.65} />
            {!interacted && <TouchRing cx={675} cy={78} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={175} text="Comme tout brille !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_rainbow_sky' && (
        <g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ opacity: interacted ? 1 : 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <RainbowArc />
            {!interacted && <TouchRing cx={400} cy={120} />}
          </motion.g>
          <g transform="translate(340, 240)">
            <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
          </g>
          {interacted && <SpeechBubble x={400} y={172} text="Oh ! Un immense arc-en-ciel !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_ladybug_leaf' && (
        <g>
          <g transform="translate(220, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(490, 340)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: 1.25 } : { scale: 1 }}
            >
              <ellipse cx="0" cy="12" rx="64" ry="28" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
              <line x1="-58" y1="12" x2="58" y2="12" stroke="#15803D" strokeWidth="2.5" />
              <g transform="translate(0, 6)">
                <LadybugProp scale={1.15} />
              </g>
              {!interacted && <TouchRing cx={0} cy={6} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={490} y={245} text="Bonjour petite coccinelle !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_dew_sparkle' && (
        <g>
          <g transform="translate(230, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(475, 365)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <ellipse cx="0" cy="0" rx="85" ry="32" fill="transparent" />
              {[
                { x: -42, y: -12 },
                { x: 0, y: 4 },
                { x: 44, y: -8 },
              ].map((d, idx) => (
                <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
                  <path
                    d="M 0 -16 C 10 -2, 12 10, 0 12 C -12 10, -10 -2, 0 -16 Z"
                    fill={interacted ? '#BAE6FD' : '#7DD3FC'}
                    stroke="#0284C7"
                    strokeWidth="2"
                  />
                  {interacted && <circle cx="-2" cy="0" r="3.5" fill="#FFFFFF" />}
                </g>
              ))}
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={475} y={265} text="On dirait des diamants !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_dusk_glow' && (
        <g>
          <g transform="translate(250, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(465, 244)">
            <VillageFriend facing="left" tunicColor="#7C3AED" />
          </g>
          <g transform="translate(400, 145)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <circle cx="0" cy="0" r="55" fill="transparent" />
              <FireflyDot scale={interacted ? 1.4 : 0.9} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={190} text="Regarde la nuit douce !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_firefly_dance' && (
        <g>
          <g transform="translate(340, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { y: [-8, 8, -8] } : { y: 0 }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <rect x="140" y="130" width="520" height="190" fill="transparent" />
            {[
              { x: 200, y: 190 },
              { x: 280, y: 155 },
              { x: 520, y: 165 },
              { x: 590, y: 210 },
              { x: 460, y: 235 },
            ].map((f, i) => (
              <g key={i} transform={`translate(${f.x}, ${f.y})`}>
                <FireflyDot scale={interacted ? 1.25 : 0.75} />
              </g>
            ))}
            {!interacted && <TouchRing cx={520} cy={165} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={145} text="Elles dansent dans la nuit !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_friends_gaze' && (
        <g>
          <g transform="translate(240, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(465, 242)">
            <VillageFriend facing="left" tunicColor="#7C3AED" />
          </g>
          <g transform="translate(390, 175)">
            <FireflyDot scale={1.15} />
          </g>
          <g transform="translate(340, 240)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <rect x="-110" y="0" width="320" height="150" fill="transparent" />
              {!interacted && <TouchRing cx={45} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={140} text="Oh ! Comme c’est magique !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_count_lights' && (
        <g>
          <g transform="translate(185, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(400, 220)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <rect x="-120" y="-80" width="340" height="160" fill="transparent" />
              {[0, 1, 2, 3, 4].map((idx) => (
                <g key={idx} transform={`translate(${(idx - 2) * 65}, ${(idx % 2) * 32 - 15})`}>
                  <FireflyDot scale={interacted ? 1.3 : 0.95} />
                </g>
              ))}
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={460} y={132} text="1, 2, 3, 4, 5 lucioles !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_starry_sky' && (
        <g>
          <g transform="translate(340, 244)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g onClick={onTrigger} className="cursor-pointer">
            <rect x="120" y="25" width="560" height="155" fill="transparent" />
            {[
              { x: 185, y: 78 },
              { x: 315, y: 58 },
              { x: 465, y: 68 },
              { x: 585, y: 92 },
            ].map((s, i) => (
              <polygon
                key={i}
                points="0,-16 4,-5 16,-5 6,3 10,14 0,7 -10,14 -6,3 -16,-5 -4,-5"
                transform={`translate(${s.x}, ${s.y}) scale(${interacted ? 1.35 : 0.85})`}
                fill="#FDE047"
              />
            ))}
            {!interacted && <TouchRing cx={465} cy={68} />}
          </motion.g>
          {interacted && <SpeechBubble x={400} y={180} text="Même les étoiles scintillent !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_emerveille_curious_eyes' && (
        <g>
          <g transform="translate(215, 242)">
            <VillageFriend facing="right" tunicColor="#7C3AED" />
          </g>
          <g transform="translate(510, 242)">
            <VillageFriend facing="left" tunicColor="#D97706" />
          </g>
          <g transform="translate(340, 238)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -12, 0] } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={165} text="Le monde est rempli de trésors !" tone="warm" />}
        </g>
      )}

      {/* ======================================================= */}
      {/* RECONNAISSANT                                           */}
      {/* ======================================================= */}
      {sceneKey === 'pg_reconnaissant_busy_day' && (
        <g>
          <g transform="translate(340, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
            >
              <PetitGuerrierCharacter mood="happy" />
              {!interacted && <TouchRing cx={60} cy={75} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={170} text="Que de gentillesse aujourd’hui !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_warm_bread' && (
        <g>
          <g transform="translate(210, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(505, 242)">
            <VillageFriend facing="left" tunicColor="#D97706" />
          </g>
          <g transform="translate(400, 358)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
            >
              <BreadBasket scale={1.15} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={385} y={175} text="Merci pour ce bon pain chaud !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_bard_music' && (
        <g>
          <g transform="translate(230, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(485, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
            >
              <OldBardCharacter facing="left" />
              {!interacted && <TouchRing cx={35} cy={90} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={495} y={165} text="Merci pour la jolie chanson !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_puppy_fetch' && (
        <g>
          <g transform="translate(235, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 375, y: 324 } : { x: 485, y: 324 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <FluffyDog facing="left" />
            <g transform="translate(-18, 42) scale(0.45)">
              <WoodenShield />
            </g>
            {!interacted && <TouchRing cx={36} cy={30} />}
          </motion.g>
          {interacted && <SpeechBubble x={385} y={180} text="Merci mon fidèle toutou !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_druidess_cup' && (
        <g>
          <g transform="translate(225, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(495, 224)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <DruidessCharacter facing="left" />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          <g transform="translate(420, 345)">
            <WarmTeaCup steaming={false} scale={1.1} />
          </g>
          {interacted && <SpeechBubble x={465} y={168} text="Merci pour l’eau fraîche !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_gather_pebbles' && (
        <g>
          <g transform="translate(205, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(475, 378)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <ellipse cx="0" cy="0" rx="115" ry="30" fill="transparent" />
              {[-75, -25, 25, 75].map((px, i) => (
                <g key={i} transform={`translate(${px}, ${interacted ? -18 : 0})`}>
                  <HeartPebble painted={false} scale={0.95} />
                </g>
              ))}
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={475} y={240} text="4 jolis cailloux tout lisses !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_paint_hearts' && (
        <g>
          <g transform="translate(195, 242)">
            <PetitGuerrierCharacter mood="happy" />
          </g>
          <g transform="translate(480, 368)">
            <motion.g onClick={onTrigger} className="cursor-pointer">
              <ellipse cx="0" cy="0" rx="125" ry="32" fill="transparent" />
              {[-75, -25, 25, 75].map((px, i) => (
                <g key={i} transform={`translate(${px}, 0)`}>
                  <HeartPebble
                    painted={interacted}
                    heartColor={i % 2 === 0 ? '#DC2626' : '#F59E0B'}
                    scale={1.05}
                  />
                </g>
              ))}
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={475} y={238} text="Des cœurs peints pour Merci !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_gift_pebbles' && (
        <g>
          <g transform="translate(160, 224)">
            <OldBardCharacter facing="right" />
          </g>
          <g transform="translate(545, 224)">
            <DruidessCharacter facing="left" />
          </g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 355, y: 240 } : { x: 335, y: 240 }}
          >
            <PetitGuerrierCharacter mood="happy" />
            {!interacted && <TouchRing cx={60} cy={72} />}
          </motion.g>
          {interacted && (
            <g>
              <g transform="translate(275, 345)">
                <HeartPebble painted heartColor="#DC2626" scale={0.85} />
              </g>
              <g transform="translate(505, 345)">
                <HeartPebble painted heartColor="#15803D" scale={0.85} />
              </g>
              <SpeechBubble x={400} y={165} text="Un petit cadeau pour chacun !" tone="warm" />
            </g>
          )}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_say_merci' && (
        <g>
          <g transform="translate(175, 240)">
            <VillageFriend facing="right" tunicColor="#D97706" />
          </g>
          <g transform="translate(525, 224)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(340, 238)">
            <motion.g onClick={onTrigger} className="cursor-pointer" whileTap={{ scale: 0.96 }}>
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={400} y={162} text="Merci beaucoup à tous !" tone="warm" />}
        </g>
      )}

      {sceneKey === 'pg_reconnaissant_circle_thanks' && (
        <g>
          <g transform="translate(145, 224)">
            <OldBardCharacter facing="right" />
          </g>
          <g transform="translate(260, 240)">
            <VillageFriend facing="right" tunicColor="#2563EB" />
          </g>
          <g transform="translate(530, 224)">
            <DruidessCharacter facing="left" />
          </g>
          <g transform="translate(380, 236)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PetitGuerrierCharacter mood={interacted ? 'jumping' : 'happy'} />
              {!interacted && <TouchRing cx={60} cy={72} />}
            </motion.g>
          </g>
          {interacted && <SpeechBubble x={405} y={158} text="Merci avec le cœur !" tone="warm" />}
        </g>
      )}
    </g>
  );
}
