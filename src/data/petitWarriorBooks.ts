import { StoryPageData } from '../types';

export const PETIT_GUERRIER_JOIE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le beau matin au village',
    paragraphs: [
      'Ce matin, un grand soleil dore les toits de paille du village.',
      'Petit-Guerrier se réveille avec un grand sourire : aujourd’hui, tout le monde prépare la fête !',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir s’étirer avec le sourire !',
    sceneKey: 'pg_joie_wake_morning',
    accentColor: '#D97706',
  },
  {
    id: 2,
    title: 'Près du grand feu de camp',
    paragraphs: ['Petit-Guerrier sautille près du grand feu de camp.'],
    touchCue: 'Touche Petit-Guerrier pour le faire sautiller près du feu de camp !',
    sceneKey: 'pg_joie_fire_drum',
    accentColor: '#D97706',
  },
  {
    id: 3,
    title: 'Le tambour qui fait boum-boum',
    paragraphs: [
      'Il entend le tambour qui fait boum-boum et voit ses amis préparer des couronnes de fleurs.',
    ],
    touchCue: 'Touche le tambour pour faire boum-boum et voir les couronnes de fleurs !',
    sceneKey: 'pg_joie_drum_crowns',
    accentColor: '#D97706',
  },
  {
    id: 4,
    title: 'Une couronne fleurie',
    paragraphs: [
      'Une amie pose doucement une couronne de fleurs jaunes et roses juste à côté de son petit casque.',
      'Petit-Guerrier rit et trouve ça trop joli !',
    ],
    touchCue: 'Touche la couronne de fleurs pour la faire briller !',
    sceneKey: 'pg_joie_crown_wear',
    accentColor: '#E09F1F',
  },
  {
    id: 5,
    title: 'La ronde avec les enfants',
    paragraphs: [
      'Il danse une ronde avec les enfants du village, offre une petite fleur jaune à la druidesse et aide à porter le grand panier de fruits.',
    ],
    touchCue: 'Touche la petite fleur jaune pour l’offrir à la druidesse !',
    sceneKey: 'pg_joie_dance_circle',
    accentColor: '#2F855A',
  },
  {
    id: 6,
    title: 'Le grand panier bien rempli',
    paragraphs: [
      'À deux, le grand panier rempli de pommes, de poires et de prunes semble tout léger.',
      'Ils le posent délicatement sur la grande table de bois.',
    ],
    touchCue: 'Touche le grand panier de fruits pour voir tout le village applaudir !',
    sceneKey: 'pg_joie_basket_laugh',
    accentColor: '#D97706',
  },
  {
    id: 7,
    title: 'Rires et applaudissements',
    paragraphs: ['Tous les villageois rient et applaudissent.'],
    touchCue: 'Touche les amis pour les faire rire et applaudir en rythme !',
    sceneKey: 'pg_joie_clap_circle',
    accentColor: '#D97706',
  },
  {
    id: 8,
    title: 'Des lanternes dorées',
    paragraphs: [
      'Quand le soir s’installe tout doucement, de petites lanternes dorées s’allument autour de la place.',
      'La musique du tambour continue tout en douceur.',
    ],
    touchCue: 'Touche la place pour allumer les lanternes de la fête !',
    sceneKey: 'pg_joie_evening_lantern',
    accentColor: '#B45309',
  },
  {
    id: 9,
    title: 'Le cœur tout léger',
    paragraphs: [
      'Petit-Guerrier a le cœur tout léger et partage un moment joyeux et chaleureux avec ses amis.',
    ],
    touchCue: 'Touche Petit-Guerrier et ses amis pour célébrer cette grande joie !',
    sceneKey: 'pg_joie_light_heart',
    accentColor: '#D97706',
  },
  {
    id: 10,
    title: 'La joie partagée',
    paragraphs: [
      'Avant d’aller se coucher, les amis se font un grand câlin.',
      'La joie grandit encore plus quand on la partage ensemble !',
    ],
    touchCue: 'Touche Petit-Guerrier pour partager un câlin joyeux !',
    sceneKey: 'pg_joie_friends_hug',
    accentColor: '#2F855A',
  },
];

export const PETIT_GUERRIER_TRISTESSE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le joli jeu dans le pré',
    paragraphs: [
      'Dans le grand pré vert, Petit-Guerrier joue avec son petit bouclier en bois.',
      'Il le fait tourner comme une roue sur l’herbe toute douce.',
    ],
    touchCue: 'Touche le petit bouclier en bois pour le voir tourner dans le pré.',
    sceneKey: 'pg_tristesse_play_meadow',
    accentColor: '#2563EB',
  },
  {
    id: 2,
    title: 'Le bouclier perdu',
    paragraphs: [
      'Petit-Guerrier a laissé rouler son petit bouclier en bois dans les hautes herbes et ne le retrouve plus.',
    ],
    touchCue: 'Touche le petit bouclier en bois qui roule dans les hautes herbes.',
    sceneKey: 'pg_tristesse_lost_shield',
    accentColor: '#2563EB',
  },
  {
    id: 3,
    title: 'Chercher partout',
    paragraphs: [
      'Il écarte les grands brins d’herbe à droite, puis à gauche.',
      'Mais le petit bouclier reste introuvable. Son cœur se serre un peu.',
    ],
    touchCue: 'Touche les hautes herbes pour aider Petit-Guerrier à chercher.',
    sceneKey: 'pg_tristesse_look_tall_grass',
    accentColor: '#2563EB',
  },
  {
    id: 4,
    title: 'Assis sur une pierre',
    paragraphs: [
      'Il s’assoit sur une pierre, les épaules baissées, avec une petite larme au coin de l’œil.',
    ],
    touchCue: 'Touche Petit-Guerrier assis tristement sur la pierre.',
    sceneKey: 'pg_tristesse_stone_tear',
    accentColor: '#2563EB',
  },
  {
    id: 5,
    title: 'La douce voix du vieux barde',
    paragraphs: [
      'Non loin de là, le vieux barde l’aperçoit et s’approche à petits pas.',
      'Il pose sa lyre et lui demande doucement s’il veut de l’aide.',
    ],
    touchCue: 'Touche le vieux barde pour le voir s’approcher gentiment.',
    sceneKey: 'pg_tristesse_bard_song',
    accentColor: '#B45309',
  },
  {
    id: 6,
    title: 'Un câlin au petit chien',
    paragraphs: [
      'Il demande de l’aide au vieux barde, fait un câlin à son petit chien tout doux et respire calmement à l’ombre.',
    ],
    touchCue: 'Touche le petit chien tout doux pour faire un gros câlin à Petit-Guerrier !',
    sceneKey: 'pg_tristesse_bard_dog',
    accentColor: '#2563EB',
  },
  {
    id: 7,
    title: 'Un ami vient aider',
    paragraphs: [
      'Un ami du village entend la nouvelle et propose de chercher près des buissons.',
      'À plusieurs, on cherche avec bien plus de courage !',
    ],
    touchCue: 'Touche l’ami qui part regarder derrière les buissons !',
    sceneKey: 'pg_tristesse_friend_searches',
    accentColor: '#2F855A',
  },
  {
    id: 8,
    title: 'Derrière un buisson',
    paragraphs: ['Un ami retrouve le petit bouclier juste derrière un buisson.'],
    touchCue: 'Touche le buisson vert pour retrouver le petit bouclier en bois !',
    sceneKey: 'pg_tristesse_bush_found',
    accentColor: '#2F855A',
  },
  {
    id: 9,
    title: 'Un doux sourire',
    paragraphs: [
      'Petit-Guerrier relève la tête avec un doux sourire : il sait que la tristesse passe et que ses amis sont là pour lui.',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir relever la tête avec son bouclier !',
    sceneKey: 'pg_tristesse_gentle_smile',
    accentColor: '#2563EB',
  },
  {
    id: 10,
    title: 'Ensemble vers le village',
    paragraphs: [
      'Petit-Guerrier serre son bouclier retrouvé contre lui et rentre au village avec son petit chien et ses amis.',
      'Quand on est triste, demander du réconfort fait toujours du bien.',
    ],
    touchCue: 'Touche Petit-Guerrier et ses amis pour rentrer joyeusement au village !',
    sceneKey: 'pg_tristesse_shield_home',
    accentColor: '#2563EB',
  },
];

export const PETIT_GUERRIER_COLERE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Tout en haut de la caisse',
    paragraphs: [
      'Dans le verger du village, Petit-Guerrier aperçoit une magnifique pomme bien rouge tout en haut d’une caisse en bois.',
      'Il se met sur la pointe des pieds pour l’attraper.',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir tendre les bras vers la caisse.',
    sceneKey: 'pg_colere_tall_crate_reach',
    accentColor: '#DC2626',
  },
  {
    id: 2,
    title: 'La grosse pomme rouge',
    paragraphs: [
      'Petit-Guerrier voulait attraper une grosse pomme rouge tout en haut de la caisse, mais elle a glissé et roulé loin.',
    ],
    touchCue: 'Touche la grosse pomme rouge tout en haut de la caisse !',
    sceneKey: 'pg_colere_apple_crate',
    accentColor: '#DC2626',
  },
  {
    id: 3,
    title: 'Bien trop loin',
    paragraphs: [
      'La pomme roule jusque dans l’herbe au bout du chemin.',
      'Petit-Guerrier sent son cœur battre vite, tout chaud dans sa poitrine.',
    ],
    touchCue: 'Touche la pomme qui a roulé loin dans le chemin.',
    sceneKey: 'pg_colere_roll_far',
    accentColor: '#DC2626',
  },
  {
    id: 4,
    title: 'Les poings serrés',
    paragraphs: [
      'Ses sourcils se froncent, ses poings se serrent et sa joue devient toute rouge.',
    ],
    touchCue: 'Touche Petit-Guerrier pour observer sa colère qui monte.',
    sceneKey: 'pg_colere_fists_red',
    accentColor: '#DC2626',
  },
  {
    id: 5,
    title: 'Dire avec des mots',
    paragraphs: [
      'Il a très envie de jeter la caisse, mais il se souvient qu’on ne tape pas et qu’on ne casse rien.',
      'Il choisit d’utiliser sa voix.',
    ],
    touchCue: 'Touche Petit-Guerrier pour voir qu’il choisit les mots plutôt que les coups.',
    sceneKey: 'pg_colere_words_not_hit',
    accentColor: '#B91C1C',
  },
  {
    id: 6,
    title: 'Souffler comme le vent',
    paragraphs: [
      'Il tape doucement du pied sur la terre, souffle comme le vent et dit avec des mots qu’il est fâché.',
    ],
    touchCue: 'Touche Petit-Guerrier pour souffler fort comme le vent !',
    sceneKey: 'pg_colere_stomp_breathe',
    accentColor: '#DC2626',
  },
  {
    id: 7,
    title: 'Comme un petit nuage',
    paragraphs: ['La colère s’envole comme un petit nuage.'],
    touchCue: 'Touche le petit nuage rouge pour le voir s’envoler dans le ciel !',
    sceneKey: 'pg_colere_cloud_flies',
    accentColor: '#2B6CB0',
  },
  {
    id: 8,
    title: 'Ramasser calmement',
    paragraphs: [
      'Ses mains se desserrent doucement et ses joues redeviennent roses.',
      'Il marche tranquillement jusqu’à la pomme rouge et la ramasse sans se presser.',
    ],
    touchCue: 'Touche la pomme rouge pour aider Petit-Guerrier à la ramasser calmement.',
    sceneKey: 'pg_colere_pick_calm',
    accentColor: '#2F855A',
  },
  {
    id: 9,
    title: 'La pomme partagée',
    paragraphs: ['Il ramasse la pomme calmement et la partage en deux avec un ami.'],
    touchCue: 'Touche la pomme rouge pour la partager en deux avec son ami !',
    sceneKey: 'pg_colere_share_apple',
    accentColor: '#2F855A',
  },
  {
    id: 10,
    title: 'Croquer ensemble',
    paragraphs: [
      'Les deux amis croquent leur moitié de pomme en souriant.',
      'Souffler et parler calme la tempête !',
    ],
    touchCue: 'Touche Petit-Guerrier et son ami pour fêter ce joli partage !',
    sceneKey: 'pg_colere_two_halves_smile',
    accentColor: '#2F855A',
  },
];

export const PETIT_GUERRIER_PEUR_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'La place tranquille',
    paragraphs: [
      'En fin d’après-midi, Petit-Guerrier se promène près des grands arbres au bord du village.',
      'Tout semble très calme autour des maisons.',
    ],
    touchCue: 'Touche Petit-Guerrier qui se promène près du bord de la forêt.',
    sceneKey: 'pg_peur_quiet_square',
    accentColor: '#0F766E',
  },
  {
    id: 2,
    title: 'Un bruit étrange',
    paragraphs: [
      'Le vent souffle fort dans les feuilles et fait un bruit étrange près du bord de la forêt.',
    ],
    touchCue: 'Touche les feuilles qui bougent au bord de la forêt !',
    sceneKey: 'pg_peur_wind_leaves',
    accentColor: '#0F766E',
  },
  {
    id: 3,
    title: 'Frou-frou dans le buisson',
    paragraphs: [
      'Une branche craque doucement : Frou-frou !',
      'Petit-Guerrier n’arrive pas à voir ce qui bouge derrière les feuilles sombres.',
    ],
    touchCue: 'Touche le buisson qui bouge pour entendre le frou-frou !',
    sceneKey: 'pg_peur_hear_rustle',
    accentColor: '#0F766E',
  },
  {
    id: 4,
    title: 'Les yeux grands ouverts',
    paragraphs: [
      'Petit-Guerrier s’arrête, les yeux grands ouverts, le ventre un peu serré.',
    ],
    touchCue: 'Touche Petit-Guerrier qui a les yeux grands ouverts.',
    sceneKey: 'pg_peur_wide_eyes',
    accentColor: '#0F766E',
  },
  {
    id: 5,
    title: 'Prendre une main rassurante',
    paragraphs: [
      'Plutôt que de rester bloqué tout seul, Petit-Guerrier se tourne vers un grand du village.',
      'Il lui demande de venir regarder avec lui.',
    ],
    touchCue: 'Touche la main de l’adulte pour que Petit-Guerrier la serre fort !',
    sceneKey: 'pg_peur_reach_adult_hand',
    accentColor: '#0F766E',
  },
  {
    id: 6,
    title: 'Tenir la main d’un adulte',
    paragraphs: [
      'Il tient la main d’un adulte rassurant du village et regarde ce qui a fait du bruit : ce n’était qu’un petit écureuil pressé !',
    ],
    touchCue: 'Touche le buisson près de la forêt pour voir qui a fait du bruit !',
    sceneKey: 'pg_peur_adult_squirrel',
    accentColor: '#0F766E',
  },
  {
    id: 7,
    title: 'Le gland du petit écureuil',
    paragraphs: [
      'Le petit écureuil tenait un gros gland rond dans ses pattes et avait juste fait bouger les feuilles !',
      'Petit-Guerrier éclate d’un petit rire soulagé.',
    ],
    touchCue: 'Touche le petit écureuil pour voir son gros gland !',
    sceneKey: 'pg_peur_acorn_laugh',
    accentColor: '#D97706',
  },
  {
    id: 8,
    title: 'Le soleil revient',
    paragraphs: [
      'L’écureuil s’enfuit en agitant sa queue touffue et le soleil revient sur la place.',
    ],
    touchCue: 'Touche le petit écureuil pour le voir filer et faire briller le soleil !',
    sceneKey: 'pg_peur_squirrel_sun',
    accentColor: '#D97706',
  },
  {
    id: 9,
    title: 'En sécurité',
    paragraphs: [
      'Petit-Guerrier se sent en sécurité : demander de l’aide ou regarder de plus près aide à surmonter sa peur.',
    ],
    touchCue: 'Touche Petit-Guerrier pour célébrer son courage sur la place !',
    sceneKey: 'pg_peur_safe_village',
    accentColor: '#0F766E',
  },
  {
    id: 10,
    title: 'Un pas courageux',
    paragraphs: [
      'Maintenant, quand un bruit le surprend, Petit-Guerrier sait qu’il peut respirer et appeler un adulte de confiance.',
      'Il repart jouer avec fierté !',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir marcher courageusement !',
    sceneKey: 'pg_peur_brave_walk',
    accentColor: '#0F766E',
  },
];

// =========================================================================
// NOUVELLE ÉMOTION NÉGATIVE : LA DÉCEPTION (Quand Petit-Guerrier est DÉÇU)
// =========================================================================
export const PETIT_GUERRIER_DECU_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le grand pique-nique promis',
    paragraphs: [
      'Depuis ce matin, Petit-Guerrier se réjouit d’aller pique-niquer dans le grand pré avec ses amis.',
      'Il a préparé une nappe à carreaux et de bons petits gâteaux.',
    ],
    touchCue: 'Touche Petit-Guerrier et son panier prêt pour le pique-nique !',
    sceneKey: 'pg_decu_picnic_plan',
    accentColor: '#475569',
  },
  {
    id: 2,
    title: 'De gros nuages gris',
    paragraphs: [
      'Tout à coup, de gros nuages gris arrivent dans le ciel au-dessus du village.',
      'Ploc, ploc, ploc ! De grosses gouttes de pluie commencent à tomber sur l’herbe.',
    ],
    touchCue: 'Touche le nuage gris pour voir la pluie tomber sur le pré !',
    sceneKey: 'pg_decu_rain_clouds',
    accentColor: '#475569',
  },
  {
    id: 3,
    title: 'Un gros soupir',
    paragraphs: [
      'On ne peut plus étaler la nappe dehors dans l’herbe mouillée.',
      'Petit-Guerrier pousse un gros soupir : il est très déçu !',
    ],
    touchCue: 'Touche Petit-Guerrier pour voir son air tout déçu devant la pluie.',
    sceneKey: 'pg_decu_heavy_sigh',
    accentColor: '#475569',
  },
  {
    id: 4,
    title: 'Le panier posé par terre',
    paragraphs: [
      'Il pose son panier par terre, regarde la pluie par la porte et sent son cœur tout raplapla.',
      'Ce n’était pas du tout ce qu’il avait imaginé.',
    ],
    touchCue: 'Touche le panier posé près de Petit-Guerrier.',
    sceneKey: 'pg_decu_drop_basket',
    accentColor: '#64748B',
  },
  {
    id: 5,
    title: 'La druidesse l’écoute',
    paragraphs: [
      'La druidesse s’approche doucement et s’assoit près de lui :',
      '« Tu avais très envie de ce pique-nique dehors, n’est-ce pas ? »',
    ],
    touchCue: 'Touche la druidesse pour qu’elle écoute Petit-Guerrier.',
    sceneKey: 'pg_decu_druidess_listens',
    accentColor: '#2F855A',
  },
  {
    id: 6,
    title: 'Dire qu’on est déçu',
    paragraphs: [
      'Petit-Guerrier hoche la tête et dit avec ses mots :',
      '« Oui, je suis très déçu à cause de la pluie. »',
    ],
    touchCue: 'Touche Petit-Guerrier pour l’aider à mettre des mots sur sa déception.',
    sceneKey: 'pg_decu_words_disappointed',
    accentColor: '#475569',
  },
  {
    id: 7,
    title: 'Une idée lumineuse',
    paragraphs: [
      'Un ami arrive avec une petite lanterne dorée et sourit :',
      '« Et si on faisait un pique-nique cabane à l’abri, avec des lanternes ? »',
    ],
    touchCue: 'Touche la lanterne dorée pour découvrir le plan B !',
    sceneKey: 'pg_decu_lantern_idea',
    accentColor: '#D97706',
  },
  {
    id: 8,
    title: 'La cabane de couvertures',
    paragraphs: [
      'Ensemble, les enfants tendent de grandes couvertures douces et posent la nappe à carreaux bien au sec.',
      'La cabane brille d’une lumière toute chaude !',
    ],
    touchCue: 'Touche les lanternes pour illuminer le pique-nique à l’abri !',
    sceneKey: 'pg_decu_blanket_fort',
    accentColor: '#D97706',
  },
  {
    id: 9,
    title: 'Les gâteaux partagés',
    paragraphs: [
      'Petit-Guerrier ouvre son panier et partage les petits gâteaux avec ses amis.',
      'Finalement, le pique-nique sous la cabane est joyeux et rigolo !',
    ],
    touchCue: 'Touche le panier pour partager les gâteaux bien au sec !',
    sceneKey: 'pg_decu_share_cakes',
    accentColor: '#2F855A',
  },
  {
    id: 10,
    title: 'La déception s’envole',
    paragraphs: [
      'Même quand tout ne se passe pas comme prévu, on a le droit d’être déçu.',
      'Puis, avec un peu d’aide, on trouve une autre jolie idée pour passer un bon moment !',
    ],
    touchCue: 'Touche Petit-Guerrier pour fêter cette belle idée ensemble !',
    sceneKey: 'pg_decu_rain_passes',
    accentColor: '#2F855A',
  },
];

// =========================================================================
// 5 ÉMOTIONS POSITIVES : FIER, CALME, TENDRESSE, ÉMERVEILLÉ, RECONNAISSANT
// =========================================================================
export const PETIT_GUERRIER_FIER_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le petit ruisseau du village',
    paragraphs: [
      'Pour aller cueillir des baies de l’autre côté du pré, il faut traverser un petit ruisseau clair.',
      'Les planches en bois sont posées juste sur la rive.',
    ],
    touchCue: 'Touche le petit ruisseau et les planches en bois sur la rive.',
    sceneKey: 'pg_fier_river_gap',
    accentColor: '#B45309',
  },
  {
    id: 2,
    title: 'Construire un petit pont',
    paragraphs: [
      'Petit-Guerrier veut réussir à poser un petit pont solide tout seul.',
      'Il soulève une première planche en bois avec application.',
    ],
    touchCue: 'Touche la planche en bois pour aider Petit-Guerrier à la soulever !',
    sceneKey: 'pg_fier_heavy_planks',
    accentColor: '#B45309',
  },
  {
    id: 3,
    title: 'Essayer doucement',
    paragraphs: [
      'Il place les planches côte à côte en vérifiant bien qu’elles ne bougent pas.',
      'Ce n’est pas facile du premier coup !',
    ],
    touchCue: 'Touche les planches pour les aligner au-dessus du ruisseau.',
    sceneKey: 'pg_fier_measure_try',
    accentColor: '#D97706',
  },
  {
    id: 4,
    title: 'Oups, ça glisse un peu !',
    paragraphs: [
      'Une planche glisse sur le bord et tombe dans l’herbe.',
      'Petit-Guerrier respire un bon coup et recommence sans se décourager.',
    ],
    touchCue: 'Touche Petit-Guerrier pour qu’il réessaye avec patience !',
    sceneKey: 'pg_fier_wobble_retry',
    accentColor: '#B45309',
  },
  {
    id: 5,
    title: 'Un pont bien solide !',
    paragraphs: [
      'Clic, clac ! Cette fois, toutes les planches sont bien calées sur les pierres.',
      'Petit-Guerrier pose un pied dessus : le pont ne bouge pas d’un millimètre !',
    ],
    touchCue: 'Touche le pont en bois pour vérifier qu’il est bien solide !',
    sceneKey: 'pg_fier_steady_bridge',
    accentColor: '#2F855A',
  },
  {
    id: 6,
    title: 'Se tenir bien droit',
    paragraphs: [
      'Petit-Guerrier se tient bien droit, le sourire rayonnant.',
      'Il sent une douce chaleur monter dans sa poitrine : il est fier de lui !',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir se tenir tout droit et fier !',
    sceneKey: 'pg_fier_stand_tall',
    accentColor: '#B45309',
  },
  {
    id: 7,
    title: 'Les amis applaudissent',
    paragraphs: [
      'Ses amis arrivent en courant et s’écrient :',
      '« Bravo Petit-Guerrier ! Quel beau pont tu as construit ! »',
    ],
    touchCue: 'Touche ses amis pour qu’ils applaudissent son travail !',
    sceneKey: 'pg_fier_cheer_friends',
    accentColor: '#D97706',
  },
  {
    id: 8,
    title: 'Aider les autres à passer',
    paragraphs: [
      'Fier et généreux, Petit-Guerrier tend la main à ses amis pour les aider à traverser en toute sécurité.',
    ],
    touchCue: 'Touche le pont pour voir les amis traverser ensemble !',
    sceneKey: 'pg_fier_help_cross',
    accentColor: '#2F855A',
  },
  {
    id: 9,
    title: 'Fier sans se moquer',
    paragraphs: [
      'Être fier, ce n’est pas dire qu’on est meilleur que les autres : c’est savourer d’avoir essayé, persévéré et réussi !',
    ],
    touchCue: 'Touche le cœur doré de Petit-Guerrier pour célébrer sa fierté.',
    sceneKey: 'pg_fier_proud_heart',
    accentColor: '#B45309',
  },
  {
    id: 10,
    title: 'Tous de l’autre côté',
    paragraphs: [
      'Tous ensemble, ils lèvent les bras de joie de l’autre côté du ruisseau.',
      'Bravo pour ce bel effort !',
    ],
    touchCue: 'Touche Petit-Guerrier et ses amis pour fêter cette réussite !',
    sceneKey: 'pg_fier_village_salute',
    accentColor: '#B45309',
  },
];

export const PETIT_GUERRIER_CALME_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Une journée bien agitée',
    paragraphs: [
      'Aujourd’hui sur la place du village, on a beaucoup couru, sauté et joué du tambour.',
      'Petit-Guerrier sent sa tête un peu fatiguée de tout ce bruit.',
    ],
    touchCue: 'Touche Petit-Guerrier qui a envie de se reposer un petit moment.',
    sceneKey: 'pg_calme_busy_square',
    accentColor: '#0284C7',
  },
  {
    id: 2,
    title: 'Vers la rivière tranquille',
    paragraphs: [
      'Il marche doucement jusqu’au bord de la rivière bleue, loin de l’agitation du village.',
      'Ici, l’eau coule tout doucement.',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir marcher vers la rivière calme.',
    sceneKey: 'pg_calme_walk_river',
    accentColor: '#0284C7',
  },
  {
    id: 3,
    title: 'Sur la mousse toute douce',
    paragraphs: [
      'Il s’assoit sur un coussin de mousse verte au pied d’un grand saule.',
      'Ses épaules se relâchent tranquillement.',
    ],
    touchCue: 'Touche Petit-Guerrier assis sur la mousse toute douce.',
    sceneKey: 'pg_calme_sit_moss',
    accentColor: '#0D9488',
  },
  {
    id: 4,
    title: 'Inspire et souffle',
    paragraphs: [
      'Petit-Guerrier ferme doucement les yeux. Il inspire l’air frais par le nez, puis souffle tout lentement comme une brise légère.',
    ],
    touchCue: 'Touche Petit-Guerrier pour le voir respirer tout doucement !',
    sceneKey: 'pg_calme_slow_breath',
    accentColor: '#0284C7',
  },
  {
    id: 5,
    title: 'Regarder les nuages',
    paragraphs: [
      'Au-dessus de sa tête, de petits nuages blancs glissent lentement dans le ciel bleu, pareils à des moutons cotonneux.',
    ],
    touchCue: 'Touche les nuages blancs pour les regarder glisser doucement.',
    sceneKey: 'pg_calme_watch_clouds',
    accentColor: '#38BDF8',
  },
  {
    id: 6,
    title: 'Écouter les petits oiseaux',
    paragraphs: [
      'Dans les branches, un petit oiseau chante Cui-cui !',
      'Dans le silence, Petit-Guerrier entend plein de sons doux qu’il n’entendait pas tout à l’heure.',
    ],
    touchCue: 'Touche l’oiseau sur la branche pour voir ses notes toutes douces.',
    sceneKey: 'pg_calme_listen_birds',
    accentColor: '#0D9488',
  },
  {
    id: 7,
    title: 'Les ronds sur l’eau',
    paragraphs: [
      'Une petite feuille se pose sur la rivière et dessine de jolis ronds qui s’agrandissent tout doucement.',
    ],
    touchCue: 'Touche l’eau bleue pour dessiner de jolis ronds tranquilles.',
    sceneKey: 'pg_calme_water_ripples',
    accentColor: '#0284C7',
  },
  {
    id: 8,
    title: 'Le petit chien s’endort',
    paragraphs: [
      'Son petit chien tout doux vient poser sa tête sur ses genoux et ferme les yeux à son tour.',
    ],
    touchCue: 'Touche doucement le petit chien qui se blottit contre Petit-Guerrier.',
    sceneKey: 'pg_calme_puppy_naps',
    accentColor: '#0284C7',
  },
  {
    id: 9,
    title: 'Un sourire serein',
    paragraphs: [
      'Le cœur de Petit-Guerrier bat doucement, régulièrement.',
      'Il ressent un grand calme, doux comme une couverture chaude.',
    ],
    touchCue: 'Touche Petit-Guerrier pour voir son sourire tout paisible.',
    sceneKey: 'pg_calme_soft_smile',
    accentColor: '#0D9488',
  },
  {
    id: 10,
    title: 'La paix intérieure',
    paragraphs: [
      'Prendre quelques minutes pour respirer au calme aide à recharger tout son corps.',
      'Petit-Guerrier se sent apaisé et prêt pour la suite de la journée !',
    ],
    touchCue: 'Touche la scène pour célébrer ce beau moment de calme.',
    sceneKey: 'pg_calme_peace_inside',
    accentColor: '#0284C7',
  },
];

export const PETIT_GUERRIER_TENDRESSE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le vent frais du soir',
    paragraphs: [
      'Lorsque le soleil descend derrière la colline, une petite brise fraîche souffle sur le village.',
      'Les fleurs referment doucement leurs pétales.',
    ],
    touchCue: 'Touche les feuilles qui dansent doucement dans la brise du soir.',
    sceneKey: 'pg_tendresse_chilly_wind',
    accentColor: '#DB2777',
  },
  {
    id: 2,
    title: 'Un petit chien qui bâille',
    paragraphs: [
      'Dans son panier, le petit chien tout doux bâille grand et cherche un peu de chaleur.',
    ],
    touchCue: 'Touche le petit chien pour le voir remuer les oreilles.',
    sceneKey: 'pg_tendresse_puppy_yawn',
    accentColor: '#DB2777',
  },
  {
    id: 3,
    title: 'Une caresse toute douce',
    paragraphs: [
      'Petit-Guerrier s’accroupit et caresse la tête du petit chien du bout des doigts, avec une grande tendresse.',
    ],
    touchCue: 'Touche Petit-Guerrier pour caresser doucement son petit chien.',
    sceneKey: 'pg_tendresse_gentle_pet',
    accentColor: '#DB2777',
  },
  {
    id: 4,
    title: 'Le vieux barde a un peu froid',
    paragraphs: [
      'Près de la porte, le vieux barde frotte ses mains pour se réchauffer après avoir chanté toute l’après-midi.',
    ],
    touchCue: 'Touche le vieux barde pour remarquer qu’il a un peu froid.',
    sceneKey: 'pg_tendresse_bard_cold',
    accentColor: '#B45309',
  },
  {
    id: 5,
    title: 'Une belle écharpe chaude',
    paragraphs: [
      'Petit-Guerrier court chercher une écharpe en laine toute moelleuse et l’enroule gentiment autour du cou du vieux barde.',
    ],
    touchCue: 'Touche l’écharpe pour l’offrir avec tendresse au vieux barde !',
    sceneKey: 'pg_tendresse_bring_scarf',
    accentColor: '#DB2777',
  },
  {
    id: 6,
    title: 'La tisane aux fleurs',
    paragraphs: [
      'À son tour, la druidesse prépare deux tasses de tisane chaude au miel pour les amis.',
      'Une bonne odeur parfumée remplit l’air !',
    ],
    touchCue: 'Touche les tasses de tisane chaude pour faire monter la vapeur parfumée.',
    sceneKey: 'pg_tendresse_warm_tea',
    accentColor: '#2F855A',
  },
  {
    id: 7,
    title: 'Un sourire attendri',
    paragraphs: [
      'La druidesse regarde Petit-Guerrier avec les yeux brillants d’affection.',
      'Prendre soin des autres rend le cœur tout doux.',
    ],
    touchCue: 'Touche la druidesse pour voir son tendre sourire !',
    sceneKey: 'pg_tendresse_druidess_smile',
    accentColor: '#DB2777',
  },
  {
    id: 8,
    title: 'Un grand câlin d’amitié',
    paragraphs: [
      'Les amis du village se serrent tous ensemble dans un grand câlin tout doux.',
      'On est tellement bien les uns contre les autres !',
    ],
    touchCue: 'Touche Petit-Guerrier et ses amis pour partager un gros câlin !',
    sceneKey: 'pg_tendresse_group_hug',
    accentColor: '#DB2777',
  },
  {
    id: 9,
    title: 'Des cœurs tout chauds',
    paragraphs: [
      'Petit-Guerrier sent son cœur tout chaud, rempli d’amour et de douceur pour sa famille et ses amis.',
    ],
    touchCue: 'Touche le cœur rose pour faire briller toute cette tendresse !',
    sceneKey: 'pg_tendresse_warm_hearts',
    accentColor: '#DB2777',
  },
  {
    id: 10,
    title: 'Douce soirée au village',
    paragraphs: [
      'La tendresse, c’est chaque petit geste doux qui dit « je tiens à toi ».',
      'Bonne et douce soirée au village !',
    ],
    touchCue: 'Touche Petit-Guerrier pour fêter cette belle soirée toute douce.',
    sceneKey: 'pg_tendresse_sweet_evening',
    accentColor: '#DB2777',
  },
];

export const PETIT_GUERRIER_EMERVEILLE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Juste après l’averse',
    paragraphs: [
      'Une courte averse vient de passer sur le village et le soleil ressort aussitôt derrière les nuages.',
      'Tout brille comme si la nature avait été lavée.',
    ],
    touchCue: 'Touche le soleil pour le faire briller après la pluie !',
    sceneKey: 'pg_emerveille_after_rain',
    accentColor: '#7C3AED',
  },
  {
    id: 2,
    title: 'Un immense arc-en-ciel',
    paragraphs: [
      'Petit-Guerrier lève les yeux et ouvre grand la bouche de surprise : un immense arc-en-ciel coloré traverse le ciel !',
    ],
    touchCue: 'Touche le ciel pour faire apparaître toutes les couleurs de l’arc-en-ciel !',
    sceneKey: 'pg_emerveille_rainbow_sky',
    accentColor: '#7C3AED',
  },
  {
    id: 3,
    title: 'Une coccinelle sur une feuille',
    paragraphs: [
      'En regardant plus près, il découvre une minuscule coccinelle rouge à points noirs posée sur une feuille verte.',
    ],
    touchCue: 'Touche la feuille pour observer la petite coccinelle !',
    sceneKey: 'pg_emerveille_ladybug_leaf',
    accentColor: '#DC2626',
  },
  {
    id: 4,
    title: 'Des gouttes comme des diamants',
    paragraphs: [
      'Sur les brins d’herbe, chaque petite goutte d’eau scintille au soleil comme un petit diamant transparent.',
    ],
    touchCue: 'Touche les gouttes d’eau pour les faire scintiller !',
    sceneKey: 'pg_emerveille_dew_sparkle',
    accentColor: '#0284C7',
  },
  {
    id: 5,
    title: 'Le crépuscule violet',
    paragraphs: [
      'Quand le soir arrive, le ciel devient bleu nuit et violet.',
      'Petit-Guerrier reste dans le pré avec ses amis pour observer la nuit qui s’installe.',
    ],
    touchCue: 'Touche le ciel du soir pour voir les premières lueurs apparaître.',
    sceneKey: 'pg_emerveille_dusk_glow',
    accentColor: '#7C3AED',
  },
  {
    id: 6,
    title: 'La danse des lucioles',
    paragraphs: [
      'Soudain, des dizaines de petites lucioles dorées s’allument au-dessus des fleurs et dansent dans les airs !',
    ],
    touchCue: 'Touche le pré pour voir les lucioles s’allumer et danser !',
    sceneKey: 'pg_emerveille_firefly_dance',
    accentColor: '#D97706',
  },
  {
    id: 7,
    title: 'Les yeux qui brillent',
    paragraphs: [
      'Petit-Guerrier et son ami regardent les lumières tourner en silence, les yeux remplis d’étoiles.',
      '« Oh ! Comme c’est magique ! » murmure Petit-Guerrier.',
    ],
    touchCue: 'Touche les deux amis pour partager leur émerveillement !',
    sceneKey: 'pg_emerveille_friends_gaze',
    accentColor: '#7C3AED',
  },
  {
    id: 8,
    title: 'Compter les petites lumières',
    paragraphs: [
      'Une, deux, trois, quatre, cinq… Ils s’amusent à suivre du doigt les petites lucioles qui clignotent doucement.',
    ],
    touchCue: 'Touche les lucioles dorées pour les voir clignoter !',
    sceneKey: 'pg_emerveille_count_lights',
    accentColor: '#E09F1F',
  },
  {
    id: 9,
    title: 'Un ciel plein d’étoiles',
    paragraphs: [
      'Tout en haut, les vraies étoiles du ciel semblent répondre aux lucioles en scintillant à leur tour.',
    ],
    touchCue: 'Touche les étoiles dans le ciel pour les faire briller fort !',
    sceneKey: 'pg_emerveille_starry_sky',
    accentColor: '#7C3AED',
  },
  {
    id: 10,
    title: 'Garder ses yeux curieux',
    paragraphs: [
      'S’émerveiller, c’est savoir regarder les petits trésors du monde avec un cœur curieux et joyeux !',
    ],
    touchCue: 'Touche Petit-Guerrier pour célébrer ce moment magique.',
    sceneKey: 'pg_emerveille_curious_eyes',
    accentColor: '#7C3AED',
  },
];

export const PETIT_GUERRIER_RECONNAISSANT_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Une journée pleine d’aide',
    paragraphs: [
      'Ce matin, Petit-Guerrier a reçu plein de gentilles attentions depuis son réveil.',
      'Il repense à tout ce que ses amis ont fait pour lui.',
    ],
    touchCue: 'Touche Petit-Guerrier qui repense à sa belle journée.',
    sceneKey: 'pg_reconnaissant_busy_day',
    accentColor: '#15803D',
  },
  {
    id: 2,
    title: 'Le bon pain du matin',
    paragraphs: [
      'D’abord, un ami du village lui a partagé un morceau de pain tout chaud avec du miel doré.',
    ],
    touchCue: 'Touche le panier de pain chaud partagé avec Petit-Guerrier !',
    sceneKey: 'pg_reconnaissant_warm_bread',
    accentColor: '#D97706',
  },
  {
    id: 3,
    title: 'La chanson du vieux barde',
    paragraphs: [
      'Ensuite, le vieux barde a joué une jolie mélodie sur sa lyre pour lui donner du courage.',
    ],
    touchCue: 'Touche la lyre du vieux barde pour faire danser la musique.',
    sceneKey: 'pg_reconnaissant_bard_music',
    accentColor: '#B45309',
  },
  {
    id: 4,
    title: 'Le petit chien fidèle',
    paragraphs: [
      'Son petit chien lui a rapporté son bouclier tombé dans l’herbe en remuant joyeusement la queue.',
    ],
    touchCue: 'Touche le petit chien tout content d’aider Petit-Guerrier !',
    sceneKey: 'pg_reconnaissant_puppy_fetch',
    accentColor: '#15803D',
  },
  {
    id: 5,
    title: 'La tasse de la druidesse',
    paragraphs: [
      'Et quand il avait soif, la druidesse lui a versé de l’eau fraîche avec une feuille de menthe.',
    ],
    touchCue: 'Touche la druidesse qui tend gentiment la coupe fraîche.',
    sceneKey: 'pg_reconnaissant_druidess_cup',
    accentColor: '#0F766E',
  },
  {
    id: 6,
    title: 'Une jolie idée pour dire merci',
    paragraphs: [
      'Petit-Guerrier sent son cœur tout gonflé de gratitude.',
      'Il ramasse quatre jolis cailloux tout lisses près du ruisseau pour préparer un cadeau.',
    ],
    touchCue: 'Touche les jolis cailloux lisses pour les ramasser !',
    sceneKey: 'pg_reconnaissant_gather_pebbles',
    accentColor: '#15803D',
  },
  {
    id: 7,
    title: 'Dessiner des cœurs',
    paragraphs: [
      'Avec de la peinture jaune, rouge et verte, il dessine un beau cœur souriant sur chaque caillou.',
    ],
    touchCue: 'Touche les cailloux pour y peindre de jolis cœurs colorés !',
    sceneKey: 'pg_reconnaissant_paint_hearts',
    accentColor: '#DC2626',
  },
  {
    id: 8,
    title: 'Offrir les cailloux Merci',
    paragraphs: [
      'Il court retrouver ses amis, le vieux barde et la druidesse pour offrir à chacun son petit caillou décoré.',
    ],
    touchCue: 'Touche Petit-Guerrier pour distribuer ses cailloux Merci !',
    sceneKey: 'pg_reconnaissant_gift_pebbles',
    accentColor: '#15803D',
  },
  {
    id: 9,
    title: 'Un grand merci du cœur',
    paragraphs: [
      '« Merci à tous pour tout ce que vous faites pour moi ! » dit Petit-Guerrier en souriant.',
      'Tout le monde est touché par sa gentillesse.',
    ],
    touchCue: 'Touche la bulle pour envoyer un grand merci à tout le village !',
    sceneKey: 'pg_reconnaissant_say_merci',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'La magie du mot Merci',
    paragraphs: [
      'Être reconnaissant, c’est voir tout ce qu’on reçoit de beau chaque jour et dire « merci » avec le cœur !',
    ],
    touchCue: 'Touche Petit-Guerrier et ses amis pour célébrer la gratitude !',
    sceneKey: 'pg_reconnaissant_circle_thanks',
    accentColor: '#15803D',
  },
];
