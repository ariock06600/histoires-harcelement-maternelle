import React, { useState } from 'react';
import { BookOpen, Gamepad2 } from 'lucide-react';
import { BOOKS } from '../data/books';
import { AgeSection, BookId, BookMeta, SpaceBookId } from '../types';
import {
  ClassroomBackdrop,
  LeoCharacter,
  MiaCharacter,
  WoodenRedTrain,
  WoodenYellowWagon,
} from './illustrations/StoryAssets';
import {
  NoeCharacter,
  PlaygroundBackdrop,
  RedBall,
  ZoeCharacter,
} from './illustrations/PlaygroundAssets';
import {
  MotricityBackdrop,
  SamiCharacter,
  TomCharacter,
} from './illustrations/SamiAssets';
import {
  CourtyardPathBackdrop,
  FoamCubeTower,
  LouCharacter,
  NinaCharacter,
} from './illustrations/LouAssets';
import {
  DinoCornerBackdrop,
  GreenTriceratops,
  JulesCharacter,
  MilaHandsCharacter,
} from './illustrations/MilaHandsAssets';
import {
  GaspardFox,
  LilaDoe,
  SoftForestBackdrop,
  YellowBush,
} from './illustrations/ForestAssets';
import {
  GoldenTreasureChest,
  GreenFrog,
  PipouHedgehog,
  TreasureForestBackdrop,
} from './illustrations/HedgehogAssets';
import {
  BallCrate,
  NoaCharacter,
  SlidePathBackdrop,
  TheoCharacter,
} from './illustrations/SlideBridgeAssets';
import {
  ClassGardenBackdrop,
  GardenTeacher,
  PetitLapin,
  WoodenPuzzleFrame,
} from './illustrations/RabbitSecretAssets';
import {
  AnaisCharacter,
  CircleRugBackdrop,
  LucasCharacter,
  PaulCharacter,
} from './illustrations/TalkingStickAssets';
import {
  ChloeCharacter,
  ConstructionCornerBackdrop,
  GastonCharacter,
  WoodenCastle,
} from './illustrations/CastleRepairAssets';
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
  RedApple,
  RiverStream,
  SongBird,
  SquirrelCharacter,
  VillageAdult,
  VillageBackdrop,
  VillageDrum,
  VillageFriend,
  VillageLantern,
  WarmScarf,
  WarmTeaCup,
  WoodenPlank,
  WoodenShield,
  YellowFlower,
} from './illustrations/PetitWarriorAssets';
import { SpaceBookCoverArt } from './illustrations/SpaceInteractiveScenes';

interface LibraryLandingProps {
  onOpenBook: (bookId: BookId) => void;
  onOpenGames: (bookId: BookId) => void;
}

function BookThumbnail({ bookId }: { bookId: BookId }) {
  if (bookId.startsWith('espace-')) {
    return <SpaceBookCoverArt bookId={bookId as SpaceBookId} />;
  }

  if (bookId === 'train-rouge') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le Train Rouge de Léo et Mia">
        <ClassroomBackdrop trackLoop />
        <g transform="translate(185, 210)">
          <LeoCharacter mood="happy" />
        </g>
        <g transform="translate(505, 210)">
          <MiaCharacter mood="happy" facing="left" tearVisible={false} />
        </g>
        <g transform="translate(280, 336)">
          <g transform="translate(0, 22)">
            <WoodenYellowWagon />
          </g>
          <g transform="translate(94, 0)">
            <WoodenRedTrain />
          </g>
        </g>
      </svg>
    );
  }

  if (bookId === 'chatouilleur-fou') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le chatouilleur fou !">
        <PlaygroundBackdrop />
        <g transform="translate(205, 220)">
          <NoeCharacter mood="happy" />
        </g>
        <g transform="translate(415, 220)">
          <ZoeCharacter mood="laughing" facing="left" />
        </g>
        <g transform="translate(615, 365)">
          <RedBall />
        </g>
      </svg>
    );
  }

  if (bookId === 'chaussures-sami') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Les chaussures de Sami">
        <MotricityBackdrop showSunSky />
        <g transform="translate(245, 224)">
          <SamiCharacter mood="smiling" sparkleShoes />
        </g>
        <g transform="translate(455, 224)">
          <TomCharacter mood="happy" facing="left" showDinoSocks />
        </g>
      </svg>
    );
  }

  if (bookId === 'cailloux-lou') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Les cailloux de Lou">
        <CourtyardPathBackdrop />
        <g transform="translate(190, 224)">
          <LouCharacter mood="happy" />
        </g>
        <g transform="translate(310, 224)">
          <NinaCharacter facing="left" />
        </g>
        <g transform="translate(505, 178)">
          <FoamCubeTower includeTopPurple highlightTop />
        </g>
      </svg>
    );
  }

  if (bookId === 'mains-mila') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Les mains douces de Mila">
        <DinoCornerBackdrop />
        <g transform="translate(205, 224)">
          <JulesCharacter mood="happy" facing="right" />
        </g>
        <g transform="translate(485, 224)">
          <MilaHandsCharacter mood="happy" facing="left" />
        </g>
        <g transform="translate(400, 368)">
          <GreenTriceratops scale={1.05} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-ours-ami') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le petit ours qui voulait un ami">
        <SoftForestBackdrop />
        <g transform="translate(585, 368)">
          <YellowBush scale={1.05} />
        </g>
        <g transform="translate(215, 286)">
          <GaspardFox mood="happy" facing="right" sitting />
        </g>
        <g transform="translate(335, 282)">
          <LilaDoe mood="happy" facing="left" sitting />
        </g>
      </svg>
    );
  }

  if (bookId === 'herisson-tresor') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le petit hérisson et le grand coffre à trésors">
        <TreasureForestBackdrop />
        <g transform="translate(570, 355)">
          <GoldenTreasureChest isOpen />
        </g>
        <g transform="translate(215, 296)">
          <PipouHedgehog mood="happy" facing="right" wearingCrown />
        </g>
        <g transform="translate(385, 300)">
          <GreenFrog mood="smiling" facing="left" />
        </g>
      </svg>
    );
  }

  if (bookId === 'pont-noa-theo') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le petit pont de Noa et Théo">
        <SlidePathBackdrop />
        <g transform="translate(185, 226)">
          <TheoCharacter mood="happy" facing="right" />
        </g>
        <g transform="translate(385, 226)">
          <NoaCharacter mood="happy" facing="left" />
        </g>
        <g transform="translate(340, 342)">
          <BallCrate ballsCount={5} />
        </g>
      </svg>
    );
  }

  if (bookId === 'secret-petit-lapin') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le secret de petit lapin">
        <ClassGardenBackdrop showBench />
        <g transform="translate(495, 160)">
          <GardenTeacher pose="bench" facing="left" />
        </g>
        <g transform="translate(175, 290)">
          <PetitLapin mood="happy" facing="right" earsUp />
        </g>
        <g transform="translate(340, 395)">
          <WoodenPuzzleFrame assembled />
        </g>
      </svg>
    );
  }

  if (bookId === 'baton-taupe') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le bâton de parole de la petite taupe">
        <CircleRugBackdrop />
        <g transform="translate(170, 265)">
          <PaulCharacter mood="listening" facing="right" holdingStar />
        </g>
        <g transform="translate(345, 280)">
          <LucasCharacter mood="talking" facing="right" holdingStick />
        </g>
        <g transform="translate(520, 265)">
          <AnaisCharacter mood="happy" facing="left" holdingStar />
        </g>
      </svg>
    );
  }

  if (bookId === 'tour-gaston-chloe') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de La tour cassée de Gaston et Chloé">
        <ConstructionCornerBackdrop />
        <g transform="translate(170, 224)">
          <GastonCharacter mood="happy" facing="right" />
        </g>
        <g transform="translate(400, 288)">
          <WoodenCastle variant="rebuilt_strong" />
        </g>
        <g transform="translate(520, 224)">
          <ChloeCharacter mood="happy" facing="left" />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-joie') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est en JOIE">
        <VillageBackdrop variant="campfire" />
        <g transform="translate(220, 238)">
          <PetitGuerrierCharacter mood="jumping" holdingFlower />
        </g>
        <g transform="translate(525, 224)">
          <DruidessCharacter facing="left" />
        </g>
        <g transform="translate(310, 358)">
          <VillageDrum scale={0.95} />
        </g>
        <g transform="translate(468, 322)">
          <YellowFlower scale={0.9} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-tristesse') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est TRISTE">
        <VillageBackdrop variant="meadow_tall_grass" />
        <g transform="translate(160, 228)">
          <OldBardCharacter facing="right" />
        </g>
        <g transform="translate(320, 238)">
          <PetitGuerrierCharacter mood="calm" holdingShield />
        </g>
        <g transform="translate(475, 326)">
          <FluffyDog facing="left" />
        </g>
        <g transform="translate(565, 362)">
          <WoodenShield scale={0.85} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-colere') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est en COLÈRE">
        <VillageBackdrop variant="orchard_crate" />
        <g transform="translate(235, 238)">
          <PetitGuerrierCharacter mood="happy" holdingApple />
        </g>
        <g transform="translate(470, 240)">
          <VillageFriend facing="left" tunicColor="#2563EB" holdingApple />
        </g>
        <g transform="translate(395, 365)">
          <RedApple scale={1.1} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-decu') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est DÉÇU">
        <VillageBackdrop variant="campfire" />
        <g transform="translate(400, 265)">
          <BlanketFort lit scale={1.08} />
        </g>
        <g transform="translate(245, 244)">
          <PetitGuerrierCharacter mood="happy" />
        </g>
        <g transform="translate(475, 244)">
          <VillageFriend facing="left" tunicColor="#2563EB" />
        </g>
        <g transform="translate(400, 220)">
          <VillageLantern lit />
        </g>
        <g transform="translate(400, 368)">
          <PicnicBasket />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-fier') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est FIER">
        <VillageBackdrop variant="river_crossing" />
        <RiverStream />
        <g transform="translate(365, 342)">
          <WoodenPlank width={135} />
          <g transform="translate(0, 22)">
            <WoodenPlank width={135} />
          </g>
        </g>
        <g transform="translate(245, 238)">
          <PetitGuerrierCharacter mood="jumping" />
        </g>
        <g transform="translate(525, 240)">
          <VillageFriend facing="left" tunicColor="#D97706" />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-calme') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est CALME">
        <VillageBackdrop variant="river_crossing" />
        <RiverStream />
        <g transform="translate(275, 242)">
          <PetitGuerrierCharacter mood="calm" sitting />
        </g>
        <g transform="translate(455, 326)">
          <FluffyDog facing="left" />
        </g>
        <g transform="translate(555, 185)">
          <SongBird scale={1.15} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-tendresse') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier ressent de la TENDRESSE">
        <VillageBackdrop variant="cozy_evening" />
        <g transform="translate(210, 224)">
          <OldBardCharacter facing="right" />
        </g>
        <g transform="translate(268, 290)">
          <WarmScarf />
        </g>
        <g transform="translate(345, 240)">
          <PetitGuerrierCharacter mood="happy" />
        </g>
        <g transform="translate(505, 224)">
          <DruidessCharacter facing="left" />
        </g>
        <g transform="translate(435, 355)">
          <WarmTeaCup steaming />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-emerveille') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est ÉMERVEILLÉ">
        <VillageBackdrop variant="meadow_tall_grass" />
        <RainbowArc />
        <g transform="translate(340, 240)">
          <PetitGuerrierCharacter mood="jumping" />
        </g>
        <g transform="translate(520, 355)">
          <LadybugProp scale={1.2} />
        </g>
        <g transform="translate(230, 170)">
          <FireflyDot scale={1.2} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-guerrier-reconnaissant') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier est RECONNAISSANT">
        <VillageBackdrop variant="campfire" />
        <g transform="translate(175, 240)">
          <VillageFriend facing="right" tunicColor="#2563EB" />
        </g>
        <g transform="translate(340, 238)">
          <PetitGuerrierCharacter mood="happy" />
        </g>
        <g transform="translate(520, 224)">
          <DruidessCharacter facing="left" />
        </g>
        <g transform="translate(290, 365)">
          <HeartPebble painted heartColor="#DC2626" />
        </g>
        <g transform="translate(455, 358)">
          <BreadBasket scale={0.95} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Quand Petit-Guerrier a PEUR">
      <VillageBackdrop variant="forest_edge" sunlit />
      <g transform="translate(175, 214)">
        <VillageAdult facing="right" />
      </g>
      <g transform="translate(270, 238)">
        <PetitGuerrierCharacter mood="safe" holdingShield />
      </g>
      <g transform="translate(505, 315)">
        <SquirrelCharacter facing="left" />
      </g>
    </svg>
  );
}

function BookCard({
  book,
  onOpenBook,
  onOpenGames,
}: {
  book: BookMeta;
  onOpenBook: (bookId: BookId) => void;
  onOpenGames: (bookId: BookId) => void;
}) {
  return (
    <article className="book-paper rounded-3xl border-2 border-[#E6D5B8] overflow-hidden shadow-sm flex flex-col justify-between">
      <div>
        <div className="bg-[#FDF8EE] p-3.5 border-b-2 border-[#E6D5B8]">
          <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#E6D5B8]">
            <BookThumbnail bookId={book.id} />
          </div>
        </div>

        <div className="p-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B5A4E]">
            <span>{book.ageRange}</span>
            <span aria-hidden="true">·</span>
            <span>{book.pages.length} pages</span>
            <span aria-hidden="true">·</span>
            <span>3 mini-jeux</span>
            <span aria-hidden="true">·</span>
            <span>{book.theme}</span>
          </div>

          <h3 className="text-xl font-display font-extrabold text-[#2B2520] text-balance">
            {book.title}
          </h3>

          <p className="text-sm sm:text-base text-[#5A4D42] leading-relaxed">
            {book.subtitle}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => onOpenBook(book.id)}
          style={{ backgroundColor: book.accentColor }}
          className="min-h-[52px] w-full px-4 py-3 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
        >
          <BookOpen className="w-5 h-5 shrink-0" />
          Ouvrir le livre
        </button>

        <button
          type="button"
          onClick={() => onOpenGames(book.id)}
          className="min-h-[48px] w-full px-4 py-2.5 rounded-2xl bg-[#F5EFE3] border-2 border-[#DECBA8] text-[#2B2520] font-display font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#EDE3D2] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
        >
          <Gamepad2 className="w-4 h-4 text-[#2B6CB0] shrink-0" />
          Mini-jeux
        </button>
      </div>
    </article>
  );
}

export function LibraryLanding({ onOpenBook, onOpenGames }: LibraryLandingProps) {
  const [sectionFilter, setSectionFilter] = useState<'all' | AgeSection>('all');

  const grandeBooks = BOOKS.filter((b) => b.section === 'grande-section');
  const moyenneBooks = BOOKS.filter((b) => b.section === 'moyenne-section');
  const petiteBooks = BOOKS.filter((b) => b.section === 'petite-section');

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Warm Library Hero Section */}
      <section className="book-paper rounded-3xl border-2 border-[#E6D5B8] p-6 sm:p-10 shadow-sm">
        <div className="max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#6B5A4E]">
            <span>Bibliothèque interactive</span>
            <span aria-hidden="true">·</span>
            <span>Petite, Moyenne & Grande Section (3 à 6 ans)</span>
            <span aria-hidden="true">·</span>
            <span>Sans lecture audio</span>
            <span aria-hidden="true">·</span>
            <span>Sans aucune publicité</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-[#2B2520] leading-tight text-balance">
            Des histoires tactiles pour grandir en douceur
          </h1>

          <p className="text-base sm:text-xl text-[#5A4D42] leading-relaxed max-w-2xl">
            Explorez nos étagères par âge pour découvrir des scènes animées au toucher et des mini-jeux variés autour des émotions, du partage, de l’empathie, du vivre-ensemble et de l’espace.
          </p>
        </div>
      </section>

      {/* Section Filter Tabs */}
      <section id="livres-disponibles" className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EDE3D2] rounded-2xl border border-[#DECBA8]">
            <button
              type="button"
              onClick={() => setSectionFilter('all')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                sectionFilter === 'all'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Toutes les histoires ({BOOKS.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionFilter('grande-section')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                sectionFilter === 'grande-section'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Grande Section · 5 à 6 ans ({grandeBooks.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionFilter('moyenne-section')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                sectionFilter === 'moyenne-section'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Moyenne Section · 4 à 5 ans ({moyenneBooks.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionFilter('petite-section')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
                sectionFilter === 'petite-section'
                  ? 'bg-white text-[#2B2520] shadow-sm'
                  : 'text-[#6B5A4E] hover:text-[#2B2520]'
              }`}
            >
              Petite Section · 3 à 4 ans ({petiteBooks.length})
            </button>
          </div>
        </div>

        {/* Grande Section Shelf */}
        {(sectionFilter === 'all' || sectionFilter === 'grande-section') && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#2B2520]">
                Grande Section · Aventures dans l’Espace
              </h2>
              <p className="text-sm text-[#6B5A4E]">
                5 à 6 ans · {grandeBooks.length} grandes histoires de 13 pages sur les émotions, l’empathie, l’amitié et le vivre-ensemble
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {grandeBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onOpenBook={onOpenBook}
                  onOpenGames={onOpenGames}
                />
              ))}
            </div>
          </div>
        )}

        {/* Moyenne Section Shelf */}
        {(sectionFilter === 'all' || sectionFilter === 'moyenne-section') && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#2B2520]">
                Moyenne Section · Les Émotions de Petit-Guerrier
              </h2>
              <p className="text-sm text-[#6B5A4E]">
                4 à 5 ans · Joie, Tristesse, Colère, Peur, Déception, Fierté, Calme, Tendresse, Émerveillement et Gratitude
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {moyenneBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onOpenBook={onOpenBook}
                  onOpenGames={onOpenGames}
                />
              ))}
            </div>
          </div>
        )}

        {/* Petite Section Shelf */}
        {(sectionFilter === 'all' || sectionFilter === 'petite-section') && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#2B2520]">
                Petite Section · Histoires du quotidien
              </h2>
              <p className="text-sm text-[#6B5A4E]">
                3 à 4 ans · {petiteBooks.length} histoires complètes avec animations et mini-jeux
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {petiteBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onOpenBook={onOpenBook}
                  onOpenGames={onOpenGames}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
