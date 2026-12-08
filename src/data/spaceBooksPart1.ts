import { StoryPageData } from '../types';

/**
 * 1. Solal et la Boussole des Émotions (13 pages)
 * Petit astronaute qui apprend à comprendre et nommer ses émotions,
 * aborde gentiment le harcèlement (moqueries répétées) et l'importance de parler.
 */
export const ESPACE_EMOTIONS_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'À bord de la Station Étoile',
    paragraphs: [
      'Tout là-haut, au milieu des étoiles qui scintillent, flotte la grande Station Étoile.',
      'Solal, un petit astronaute de cinq ans, adore observer les planètes par le hublot rond. Mais parfois, dans son ventre et dans sa tête, il sent comme un tourbillon de météo bizarre qu’il n’arrive pas à comprendre.',
    ],
    touchCue: 'Touche Solal près du hublot pour faire scintiller les étoiles !',
    sceneKey: 'sp_emotions_1',
    accentColor: '#3B5BDB',
  },
  {
    id: 2,
    title: 'La drôle de tempête intérieure',
    paragraphs: [
      'Ce matin-là, Solal a le cœur qui bat très vite et les mains toutes chaudes.',
      'Il ne sait pas si c’est de la colère, de la peur ou de la tristesse. Tout se mélange dans son casque comme une petite nébuleuse grise.',
    ],
    dialogue: '« Pourquoi j’ai comme des nuages dans le ventre ? »',
    touchCue: 'Touche la petite nébuleuse près de Solal pour l’observer de plus près.',
    sceneKey: 'sp_emotions_2',
    accentColor: '#4C6EF5',
  },
  {
    id: 3,
    title: 'La Boussole des Émotions',
    paragraphs: [
      'La commandante Stella, qui connaît très bien les voyages dans l’espace, lui tend un objet magique qui brille doucement : une Boussole des Émotions.',
      'Chaque couleur de la boussole aide à mettre un mot sur ce que l’on ressent : jaune pour la joie, bleu pour la tristesse, rouge pour la colère, vert pour la peur et turquoise pour le calme.',
    ],
    dialogue: '« Regarde ta boussole à chaque escale, Solal. Nommer une émotion, c’est déjà l’apprivoiser. »',
    touchCue: 'Touche la Boussole des Émotions pour voir briller toutes ses couleurs !',
    sceneKey: 'sp_emotions_3',
    accentColor: '#2B6CB0',
  },
  {
    id: 4,
    title: 'Escale sur la Planète Soleil',
    paragraphs: [
      'Solal embarque dans sa petite fusée jusqu’à la Planète Soleil, où les cristaux chantent quand on saute dessus.',
      'Solal fait des bonds géants en apesanteur et éclate de rire. Sa boussole s’allume d’un beau jaune doré !',
    ],
    dialogue: '« Oh ! Quand mon cœur saute et pétille comme ça… c’est la JOIE ! »',
    touchCue: 'Touche Solal pour le faire bondir très haut sur la Planète Soleil !',
    sceneKey: 'sp_emotions_4',
    accentColor: '#D97706',
  },
  {
    id: 5,
    title: 'Sur la Planète des Ombres Douces',
    paragraphs: [
      'Plus loin, Solal atterrit sur une planète où une grosse météorite fait une grande ombre derrière un rocher.',
      'Son ventre se serre et ses jambes tremblent un peu. L’aiguille de sa boussole tourne vers le vert.',
    ],
    dialogue: '« J’ai le ventre tout serré… ça, c’est la PEUR ! »',
    touchCue: 'Touche la lumière de son casque pour éclairer derrière le rocher.',
    sceneKey: 'sp_emotions_5',
    accentColor: '#0F766E',
  },
  {
    id: 6,
    title: 'Le souffle qui rassure',
    paragraphs: [
      'En allumant sa petite lampe, Solal découvre que la grande ombre venait juste d’un adorable bébé étoile qui dormait là !',
      'Solal inspire lentement par le nez et souffle tout doucement. Sa boussole passe au turquoise : c’est le CALME.',
    ],
    touchCue: 'Touche Solal pour respirer doucement avec lui et allumer le calme.',
    sceneKey: 'sp_emotions_6',
    accentColor: '#0284C7',
  },
  {
    id: 7,
    title: 'De retour au réfectoire de la station',
    paragraphs: [
      'De retour sur la Station Étoile, Solal s’assoit pour goûter sa compote de lune.',
      'Mais chaque jour depuis une semaine, un grand camarade nommé Viktor se moque de lui : il imite sa petite taille et lui cache ses bottes lunaires en ricanant.',
    ],
    dialogue: '« Encore le mini-astronaute ! Tu es trop petit pour piloter une vraie fusée ! »',
    touchCue: 'Touche Viktor pour voir ce qui se passe au réfectoire.',
    sceneKey: 'sp_emotions_7',
    accentColor: '#DC2626',
  },
  {
    id: 8,
    title: 'Un mélange lourd dans le cœur',
    paragraphs: [
      'Solal baisse les yeux. Une larme roule sur sa joue et ses poings se serrent sous la table.',
      'Sa boussole clignote entre le bleu et le rouge ! Il comprend soudain ce qu’il ressent : il a de la TRISTESSE parce que ça fait mal, et de la COLÈRE parce que ce n’est pas juste.',
    ],
    dialogue: '« Ça se répète tous les jours… Ce n’est plus une blague, c’est du harcèlement, et ça me rend triste et fâché. »',
    touchCue: 'Touche la boussole de Solal pour nommer sa tristesse et sa colère.',
    sceneKey: 'sp_emotions_8',
    accentColor: '#2563EB',
  },
  {
    id: 9,
    title: 'Oser en parler',
    paragraphs: [
      'Avant, Solal restait tout seul dans sa cabine sans rien dire parce qu’il pensait que personne ne comprendrait.',
      'Mais aujourd’hui, il serre sa boussole contre lui et décide d’aller voir la commandante Stella.',
    ],
    touchCue: 'Touche Solal pour l’encourager à marcher vers la commandante Stella !',
    sceneKey: 'sp_emotions_9',
    accentColor: '#3B5BDB',
  },
  {
    id: 10,
    title: 'Les mots qui libèrent',
    paragraphs: [
      'La commandante Stella s’agenouille à la hauteur de Solal et l’écoute avec beaucoup de douceur.',
      'Solal arrive à tout raconter avec des mots simples et précis.',
    ],
    dialogue: '« Commandante, Viktor se moque de moi tous les jours et cache mes bottes. Je me sens triste, en colère et j’ai peur de venir au réfectoire. »',
    touchCue: 'Touche la commandante Stella pour voir son sourire rassurant.',
    sceneKey: 'sp_emotions_10',
    accentColor: '#2F855A',
  },
  {
    id: 11,
    title: 'Protéger et expliquer',
    paragraphs: [
      '« Tu as été très courageux d’en parler, Solal », répond la commandante. « Sur notre station, personne n’a le droit de faire du mal ou de se moquer encore et encore. »',
      'Elle va parler calmement et fermement à Viktor pour lui faire comprendre que ses moqueries blessent vraiment Solal et doivent s’arrêter immédiatement.',
    ],
    touchCue: 'Touche la commandante pour voir Viktor écouter et rendre les bottes.',
    sceneKey: 'sp_emotions_11',
    accentColor: '#2B6CB0',
  },
  {
    id: 12,
    title: 'Le cœur tout léger',
    paragraphs: [
      'Viktor baisse la tête, rend les bottes lunaires et demande pardon à Solal.',
      'Solal sent une grande chaleur douce dans sa poitrine : il ressent de la FIERTÉ d’avoir su nommer ses émotions et demander de l’aide.',
    ],
    dialogue: '« Pardon Solal. Je ne me moquerai plus de toi. »',
    touchCue: 'Touche Solal pour voir briller son grand sourire fier !',
    sceneKey: 'sp_emotions_12',
    accentColor: '#D97706',
  },
  {
    id: 13,
    title: 'Un ciel plein d’étoiles claires',
    paragraphs: [
      'Le soir, Solal regarde par le hublot avec ses amis. Il n’a même plus besoin de regarder sa boussole tout le temps : il sait maintenant écouter son cœur.',
      'Toutes les émotions sont des messages importants, et en parler à quelqu’un de confiance aide toujours à retrouver la lumière.',
    ],
    touchCue: 'Touche Solal et ses amis pour faire briller toutes les étoiles de la station !',
    sceneKey: 'sp_emotions_13',
    accentColor: '#3B5BDB',
  },
];

/**
 * 2. Les Mots-Étoiles du Vaisseau Lumière (13 pages)
 * Deux jeunes astronautes se disputent avec des mots méchants à bord d'un vaisseau.
 * Différence entre les mots qui font du mal et les mots qui font du bien.
 */
export const ESPACE_MOTS_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'À bord du Vaisseau Lumière',
    paragraphs: [
      'À bord du Vaisseau Lumière, Maël et Lina sont deux jeunes astronautes inséparables.',
      'Aujourd’hui, ils doivent construire ensemble une maquette de satellite brillant dans la cabine de jeu.',
    ],
    touchCue: 'Touche le Vaisseau Lumière pour lancer la mission de Maël et Lina !',
    sceneKey: 'sp_mots_1',
    accentColor: '#7C3AED',
  },
  {
    id: 2,
    title: 'Une petite erreur d’antenne',
    paragraphs: [
      'Maël essaie de visser une petite antenne dorée sur le satellite, mais ses gants d’astronaute glissent.',
      'Clac ! L’antenne tombe et fait basculer deux panneaux bleus que Lina venait de poser.',
    ],
    touchCue: 'Touche le satellite pour voir l’antenne glisser.',
    sceneKey: 'sp_mots_2',
    accentColor: '#D97706',
  },
  {
    id: 3,
    title: 'Le premier mot-météorite',
    paragraphs: [
      'Lina sent la colère monter très vite. Sans réfléchir, elle crie un mot piquant vers Maël :',
    ],
    dialogue: '« Tu es vraiment nul, Maël ! Tu casses toujours tout ! »',
    touchCue: 'Touche le mot piquant pour voir comme il ressemble à une grosse météorite grise.',
    sceneKey: 'sp_mots_3',
    accentColor: '#DC2626',
  },
  {
    id: 4,
    title: 'Un autre mot qui pique',
    paragraphs: [
      'Maël a mal au cœur en entendant ça. Alors pour se défendre, il renvoie lui aussi une parole blessante :',
    ],
    dialogue: '« Et toi, tu es méchante ! Je ne veux plus jamais jouer avec toi ! »',
    touchCue: 'Touche Maël pour voir les deux météorites flotter dans la cabine.',
    sceneKey: 'sp_mots_4',
    accentColor: '#B91C1C',
  },
  {
    id: 5,
    title: 'La cabine devient toute grise',
    paragraphs: [
      'Bizarrement, dans le Vaisseau Lumière, les mots méchants deviennent lourds comme des cailloux de l’espace.',
      'Ils pèsent sur le ventre de Maël et sur celui de Lina. Plus personne n’a envie de rire, ni de construire le satellite.',
    ],
    touchCue: 'Touche les gros nuages gris pour voir comme les mots méchants alourdissent tout.',
    sceneKey: 'sp_mots_5',
    accentColor: '#475569',
  },
  {
    id: 6,
    title: 'L’alerte douce du robot Pico',
    paragraphs: [
      'Le petit robot de bord, Pico, arrive en roulant et allume son écran bleu.',
      'Il montre deux images très claires à Maël et Lina : une grosse météorite piquante d’un côté, et une douce étoile dorée de l’autre.',
    ],
    dialogue: '« Bip-bip ! Attention : les mots ont un vrai pouvoir dans notre vaisseau ! »',
    touchCue: 'Touche le petit robot Pico pour illuminer son écran !',
    sceneKey: 'sp_mots_6',
    accentColor: '#2B6CB0',
  },
  {
    id: 7,
    title: 'Les mots qui font mal',
    paragraphs: [
      'Pico explique calmement : « Dire “tu es nul” ou “tu es méchante”, c’est comme lancer une météorite. On ne voit pas de bleu sur la peau, mais ça fait très mal à l’intérieur du cœur. »',
      'Maël regarde Lina : il voit qu’elle a les yeux tout mouillés. Lina regarde Maël : il a les épaules toutes baissées.',
    ],
    touchCue: 'Touche Maël et Lina pour voir qu’ils ont tous les deux de la peine.',
    sceneKey: 'sp_mots_7',
    accentColor: '#64748B',
  },
  {
    id: 8,
    title: 'Les mots qui font du bien',
    paragraphs: [
      '« Et savez-vous ce que font les mots gentils ? » demande Pico en pointant l’étoile dorée.',
      '« Ils réchauffent, ils encouragent, ils réparent le cœur et donnent envie de réessayer ensemble ! »',
    ],
    touchCue: 'Touche l’étoile dorée pour la faire rayonner dans toute la cabine !',
    sceneKey: 'sp_mots_8',
    accentColor: '#D97706',
  },
  {
    id: 9,
    title: 'Le premier mot-étoile de Lina',
    paragraphs: [
      'Lina respire profondément. Elle fait un pas vers Maël et choisit un mot tout doux :',
    ],
    dialogue: '« Pardon Maël. Tu n’es pas nul, j’étais juste fâchée que les panneaux tombent. »',
    touchCue: 'Touche Lina pour lancer son premier mot-étoile doré !',
    sceneKey: 'sp_mots_9',
    accentColor: '#7C3AED',
  },
  {
    id: 10,
    title: 'La réponse lumineuse de Maël',
    paragraphs: [
      'La grosse météorite gris foncé fond aussitôt en poussière d’étoiles ! Maël sourit timidement et répond :',
    ],
    dialogue: '« Pardon aussi, Lina. Je suis désolé d’avoir dit que tu étais méchante. On répare le satellite ensemble ? »',
    touchCue: 'Touche Maël pour envoyer une deuxième étoile lumineuse !',
    sceneKey: 'sp_mots_10',
    accentColor: '#2F855A',
  },
  {
    id: 11,
    title: 'Des mots pour s’encourager',
    paragraphs: [
      'Les deux jeunes astronautes reprennent leurs outils. Cette fois, quand les gants glissent un peu, Lina dit avec un grand sourire :',
    ],
    dialogue: '« Tiens, je maintiens le panneau et tu visses l’antenne. Tu vas y arriver ! »',
    touchCue: 'Touche le satellite pour fixer l’antenne ensemble !',
    sceneKey: 'sp_mots_11',
    accentColor: '#2B6CB0',
  },
  {
    id: 12,
    title: 'Le satellite s’illumine',
    paragraphs: [
      'Clic ! L’antenne tient parfaitement droit et le satellite s’allume de mille couleurs.',
      '« Super équipe ! » s’écrie Maël. « Merci de m’avoir aidé ! » ajoute Lina.',
    ],
    touchCue: 'Touche le satellite terminé pour le faire briller !',
    sceneKey: 'sp_mots_12',
    accentColor: '#D97706',
  },
  {
    id: 13,
    title: 'Le pouvoir de nos paroles',
    paragraphs: [
      'Dans le Vaisseau Lumière, les météorites grises ont disparu. Des dizaines d’étoiles dorées dansent autour des hublots.',
      'Maël et Lina ne l’oublieront jamais : les mots ont un vrai pouvoir. On peut toujours choisir ceux qui construisent et qui font du bien.',
    ],
    touchCue: 'Touche les étoiles autour de Maël et Lina pour fêter leurs beaux mots !',
    sceneKey: 'sp_mots_13',
    accentColor: '#7C3AED',
  },
];

/**
 * 3. Bip-Bop sur la Base Lunaire (13 pages)
 * Un petit robot se sent exclu par les autres habitants d'une base lunaire.
 * Le héros (Nora) apprend à se mettre à la place de l'autre (empathie).
 */
export const ESPACE_ROBOT_EMPATHIE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Bienvenue sur la Base Lunaire',
    paragraphs: [
      'Sur la Lune argentée, sous un grand dôme de verre, vivent de jeunes explorateurs et un petit robot rond nommé Bip-Bop.',
      'Bip-Bop a des petites roues qui couinent un peu et une antenne bleue qui clignote quand il est content.',
    ],
    touchCue: 'Touche Bip-Bop pour faire clignoter sa petite antenne bleue !',
    sceneKey: 'sp_robot_1',
    accentColor: '#0284C7',
  },
  {
    id: 2,
    title: 'La course des cratères',
    paragraphs: [
      'Chaque après-midi, les enfants de la base jouent à sauter très haut dans le jardin lunaire.',
      'Bip-Bop roule vers eux plein d’espoir : il aimerait tellement jouer aussi !',
    ],
    dialogue: '« Bip-bop ! Est-ce que je peux jouer à la course avec vous ? »',
    touchCue: 'Touche Bip-Bop qui s’approche du groupe en roulant.',
    sceneKey: 'sp_robot_2',
    accentColor: '#2B6CB0',
  },
  {
    id: 3,
    title: 'Mis de côté',
    paragraphs: [
      'Mais les enfants rient entre eux et lui tournent le dos :',
    ],
    dialogue: '« Non, tu es trop lent avec tes roues ! Va ranger les cailloux lunaires tout seul ! »',
    touchCue: 'Touche les enfants pour voir comment Bip-Bop est laissé derrière.',
    sceneKey: 'sp_robot_3',
    accentColor: '#64748B',
  },
  {
    id: 4,
    title: 'La lumière bleue s’éteint',
    paragraphs: [
      'Bip-Bop fait demi-tour tout doucement. Sa petite antenne ne clignote plus.',
      'Il va s’asseoir tout seul derrière un gros rocher gris, loin des rires du groupe.',
    ],
    touchCue: 'Touche Bip-Bop assis tout seul près du rocher lunaire.',
    sceneKey: 'sp_robot_4',
    accentColor: '#475569',
  },
  {
    id: 5,
    title: 'Nora observe de loin',
    paragraphs: [
      'Nora, une jeune astronaute qui faisait partie de la course, s’arrête soudain de sauter.',
      'Elle regarde Bip-Bop tout recroquevillé derrière le rocher, et quelque chose lui pince le cœur.',
    ],
    touchCue: 'Touche Nora pour qu’elle regarde en direction de Bip-Bop.',
    sceneKey: 'sp_robot_5',
    accentColor: '#0284C7',
  },
  {
    id: 6,
    title: 'Se mettre à sa place',
    paragraphs: [
      'Nora ferme les yeux un instant et s’imagine à la place du petit robot.',
      'Elle se souvient du premier jour où elle est arrivée sur la base et ne connaissait personne. Comme elle s’était sentie toute petite et triste !',
    ],
    dialogue: '« Si c’était moi qui étais toute seule derrière ce rocher… j’aurais vraiment gros sur le cœur. »',
    touchCue: 'Touche Nora pour voir sa pensée pleine d’empathie.',
    sceneKey: 'sp_robot_6',
    accentColor: '#7C3AED',
  },
  {
    id: 7,
    title: 'Un pas vers Bip-Bop',
    paragraphs: [
      'Nora quitte la course et marche doucement vers le rocher gris. Elle s’assoit juste à côté de Bip-Bop.',
    ],
    dialogue: '« Bonjour Bip-Bop. Je crois que ça t’a fait de la peine qu’on te dise non, n’est-ce pas ? »',
    touchCue: 'Touche Nora pour la faire s’asseoir gentiment à côté de Bip-Bop.',
    sceneKey: 'sp_robot_7',
    accentColor: '#2F855A',
  },
  {
    id: 8,
    title: 'Un petit cœur de métal',
    paragraphs: [
      'Sur l’écran du ventre de Bip-Bop, un petit cœur bleu apparaît, un peu fissuré.',
    ],
    dialogue: '« Oui… Même si je suis un robot, être laissé tout seul me rend vraiment triste. »',
    touchCue: 'Touche l’écran du cœur de Bip-Bop pour le réchauffer.',
    sceneKey: 'sp_robot_8',
    accentColor: '#2563EB',
  },
  {
    id: 9,
    title: 'Une idée géniale',
    paragraphs: [
      'Nora sourit et pose sa main sur l’épaule métallique de Bip-Bop.',
      '« Tes roues sont peut-être moins rapides pour sauter, mais tu sais éclairer les tunnels et tracer des pistes super droites ! On peut inventer un jeu où chacun a un rôle ! »',
    ],
    touchCue: 'Touche Bip-Bop pour voir son antenne se rallumer d’un coup !',
    sceneKey: 'sp_robot_9',
    accentColor: '#D97706',
  },
  {
    id: 10,
    title: 'Expliquer aux autres enfants',
    paragraphs: [
      'Nora retourne voir ses camarades avec Bip-Bop. Elle leur demande doucement :',
    ],
    dialogue: '« Imaginez si on vous disait que vous n’avez pas le droit de jouer… Vous seriez tristes, non ? Bip-Bop aussi ressent ça ! »',
    touchCue: 'Touche Nora qui parle avec douceur aux enfants de la base.',
    sceneKey: 'sp_robot_10',
    accentColor: '#0284C7',
  },
  {
    id: 11,
    title: 'Comprendre ce que vit l’autre',
    paragraphs: [
      'Les autres enfants réfléchissent en silence. L’un d’eux s’approche de Bip-Bop avec un air désolé :',
    ],
    dialogue: '« C’est vrai, on n’avait pas pensé à ta peine, Bip-Bop. Pardon ! Tu veux être le guide lumineux de notre chasse aux étoiles ? »',
    touchCue: 'Touche le camarade pour qu’il tende la main à Bip-Bop !',
    sceneKey: 'sp_robot_11',
    accentColor: '#2F855A',
  },
  {
    id: 12,
    title: 'La grande chasse aux étoiles',
    paragraphs: [
      'L’écran du cœur de Bip-Bop brille de mille feux ! Grâce à son phare bleu, toute l’équipe découvre cinq cristaux cachés dans les cratères.',
      'Tout le monde rit, s’entraide et félicite Bip-Bop.',
    ],
    touchCue: 'Touche Bip-Bop pour allumer son grand phare bleu sur les cratères !',
    sceneKey: 'sp_robot_12',
    accentColor: '#D97706',
  },
  {
    id: 13,
    title: 'La magie de l’empathie',
    paragraphs: [
      'Le soir, sous les étoiles de la Base Lunaire, Bip-Bop n’est plus jamais seul.',
      'Nora et tous les habitants ont appris le plus beau super-pouvoir de l’espace : se mettre à la place de l’autre pour comprendre son cœur.',
    ],
    touchCue: 'Touche Nora, Bip-Bop et leurs amis pour célébrer leur amitié !',
    sceneKey: 'sp_robot_13',
    accentColor: '#0284C7',
  },
];

/**
 * 4. Les Amis de la Planète Prisma (13 pages)
 * Sur une planète colorée, tous les personnages sont différents (forme, couleur, taille, façon de parler).
 * Un groupe refuse d'abord d'accepter ces différences, puis découvre la richesse de l'amitié.
 */
export const ESPACE_DIFFERENCES_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'La merveilleuse Planète Prisma',
    paragraphs: [
      'Très loin dans la galaxie tourne la Planète Prisma, couverte de collines turquoise, de fleurs dorées et de rivières mauves.',
      'C’est une planète où personne ne se ressemble, et c’est ce qui la rend extraordinaire.',
    ],
    touchCue: 'Touche les fleurs colorées de la Planète Prisma pour les faire scintiller !',
    sceneKey: 'sp_diff_1',
    accentColor: '#DB2777',
  },
  {
    id: 2,
    title: 'Quatre voisins très différents',
    paragraphs: [
      'Il y a Pom, toute ronde et couleur corail, qui parle en faisant des petits sons musicaux.',
      'Il y a Filo, très grand et vert menthe, qui marche lentement. Il y a Étoile-Lune, en forme d’étoile jaune, et Mini-Pouf, tout petit et violet, qui chuchote doucement.',
    ],
    touchCue: 'Touche les quatre habitants de Prisma pour les voir saluer !',
    sceneKey: 'sp_diff_2',
    accentColor: '#7C3AED',
  },
  {
    id: 3,
    title: 'L’arrivée de la fusée des Explorateurs',
    paragraphs: [
      'Un matin, une fusée se pose sur la place centrale. Un groupe de jeunes astronautes en descend, tous vêtus de combinaisons bleues identiques.',
      'Parmi eux se trouve Maya, une petite astronaute très curieuse.',
    ],
    touchCue: 'Touche la fusée pour ouvrir la porte aux explorateurs !',
    sceneKey: 'sp_diff_3',
    accentColor: '#2B6CB0',
  },
  {
    id: 4,
    title: '« Ils sont trop bizarres ! »',
    paragraphs: [
      'En voyant Pom, Filo, Étoile-Lune et Mini-Pouf, quelques astronautes du groupe reculent et chuchotent entre eux :',
    ],
    dialogue: '« Regardez ! Celui-là est trop grand, celle-là est toute ronde, et on ne comprend pas bien leur façon de parler ! On reste entre nous ! »',
    touchCue: 'Touche le groupe d’astronautes qui recule.',
    sceneKey: 'sp_diff_4',
    accentColor: '#D97706',
  },
  {
    id: 5,
    title: 'Deux camps sur la place',
    paragraphs: [
      'Le groupe trace même une ligne dans le sable coloré : d’un côté ceux qui se ressemblent, de l’autre les habitants de Prisma.',
      'Les fleurs de la planète semblent moins briller. Pom et Mini-Pouf baissent tristement leurs petites antennes.',
    ],
    touchCue: 'Touche doucement Pom et Mini-Pouf pour leur montrer ta gentillesse.',
    sceneKey: 'sp_diff_5',
    accentColor: '#64748B',
  },
  {
    id: 6,
    title: 'Maya traverse la ligne',
    paragraphs: [
      'Maya regarde la ligne dans le sable et secoue la tête. Elle n’a pas envie d’exclure quelqu’un juste parce qu’il est différent !',
      'Elle traverse tranquillement la ligne avec un grand sourire.',
    ],
    dialogue: '« Bonjour ! Moi c’est Maya. Vous voulez bien me montrer comment vous jouez ici ? »',
    touchCue: 'Touche Maya pour la faire avancer vers les amis de Prisma !',
    sceneKey: 'sp_diff_6',
    accentColor: '#DB2777',
  },
  {
    id: 7,
    title: 'Écouter autrement',
    paragraphs: [
      'Pom fait un petit « Plim-plom ! » joyeux en tendant une fleur. Mini-Pouf chuchote tout doucement en dessinant un cœur dans le sable.',
      'Maya prend le temps d’écouter. Même avec une façon différente de parler, on se comprend très bien quand on fait attention !',
    ],
    touchCue: 'Touche Pom pour entendre sa jolie musique « Plim-plom ! ».',
    sceneKey: 'sp_diff_7',
    accentColor: '#E11D48',
  },
  {
    id: 8,
    title: 'Oh non ! Le ballon coincé',
    paragraphs: [
      'Tout à coup, le ballon brillant des autres astronautes rebondit trop loin et reste coincé tout en haut d’un grand cristal !',
      'Ils sautent tous ensemble, mais aucun d’eux n’est assez grand pour l’attraper.',
    ],
    touchCue: 'Touche le ballon coincé tout en haut du cristal.',
    sceneKey: 'sp_diff_8',
    accentColor: '#2B6CB0',
  },
  {
    id: 9,
    title: 'Chaque différence est une force',
    paragraphs: [
      'Filo, qui est très grand, tend son long bras vert menthe et décroche doucement le ballon !',
      'Puis, quand la petite clé de leur sac tombe sous une racine étroite, c’est Mini-Pouf le tout petit qui se faufile pour la récupérer !',
    ],
    touchCue: 'Touche Filo et Mini-Pouf pour voir leurs super talents en action !',
    sceneKey: 'sp_diff_9',
    accentColor: '#0F766E',
  },
  {
    id: 10,
    title: 'Des yeux qui s’ouvrent',
    paragraphs: [
      'Les astronautes du groupe ouvrent de grands yeux étonnés, puis un grand sourire illumine leurs visages.',
    ],
    dialogue: '« Merci beaucoup ! On s’est trompés tout à l’heure… Vos différences sont géniales ! Pardon de vous avoir mis de côté. »',
    touchCue: 'Touche les astronautes qui effacent la ligne dans le sable !',
    sceneKey: 'sp_diff_10',
    accentColor: '#2F855A',
  },
  {
    id: 11,
    title: 'La grande ronde arc-en-ciel',
    paragraphs: [
      'Pom lance un rythme joyeux, Étoile-Lune éclaire la piste et tout le monde danse ensemble sur la place de Prisma.',
      'Les grands, les petits, les ronds, les étoiles, ceux qui parlent fort et ceux qui chuchotent : tous rient ensemble !',
    ],
    touchCue: 'Touche les amis pour faire tourner la grande ronde arc-en-ciel !',
    sceneKey: 'sp_diff_11',
    accentColor: '#DB2777',
  },
  {
    id: 12,
    title: 'Un bouquet de mille couleurs',
    paragraphs: [
      'Maya regarde ses nouveaux amis et remarque quelque chose de merveilleux :',
    ],
    dialogue: '« C’est comme un arc-en-ciel : s’il n’y avait qu’une seule couleur, ce serait bien moins joli ! »',
    touchCue: 'Touche l’arc-en-ciel cosmique au-dessus de la planète Prisma !',
    sceneKey: 'sp_diff_12',
    accentColor: '#7C3AED',
  },
  {
    id: 13,
    title: 'Différents et amis pour toujours',
    paragraphs: [
      'Avant de repartir, toute l’équipe fait une grande photo souvenir sous les étoiles.',
      'Sur la Planète Prisma comme à l’école, on peut être très différents et devenir les meilleurs amis du monde.',
    ],
    touchCue: 'Touche toute l’équipe pour prendre la photo souvenir de l’amitié !',
    sceneKey: 'sp_diff_13',
    accentColor: '#DB2777',
  },
];

/**
 * 5. Mission sur la Planète Mystère (13 pages)
 * Le héros (Timo) doit comprendre ce qu'est un vrai ami lors d'une mission sur une planète inconnue.
 * Différence entre quelqu'un qui exclut et quelqu'un qui aide et partage.
 */
export const ESPACE_VRAI_AMI_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Départ pour la Planète Mystère',
    paragraphs: [
      'Aujourd’hui est un grand jour : le jeune astronaute Timo part en mission d’exploration sur la Planète Mystère, couverte de cristaux lumineux.',
      'Il voyage avec deux autres cadets de l’école spatiale : Marco, qui adore commander, et Éloa, calme et souriante.',
    ],
    touchCue: 'Touche la fusée pour atterrir en douceur sur la Planète Mystère !',
    sceneKey: 'sp_ami_1',
    accentColor: '#0F766E',
  },
  {
    id: 2,
    title: 'La carte aux cristaux',
    paragraphs: [
      'Leur mission est simple : récolter trois cristaux de lumière et les rapporter ensemble au vaisseau avant la tombée de la nuit étoilée.',
      'Timo est très enthousiaste et veut absolument se faire un super ami pendant cette aventure.',
    ],
    touchCue: 'Touche la carte lumineuse dans les mains de Timo !',
    sceneKey: 'sp_ami_2',
    accentColor: '#2B6CB0',
  },
  {
    id: 3,
    title: 'Les belles promesses de Marco',
    paragraphs: [
      'Dès la sortie du vaisseau, Marco passe son bras sur l’épaule de Timo en lui montrant un gros cristal brillant :',
    ],
    dialogue: '« Viens avec moi, Timo ! Nous deux on est les plus forts. On laisse Éloa derrière, elle est trop lente ! »',
    touchCue: 'Touche Marco pour voir ce qu’il propose à Timo.',
    sceneKey: 'sp_ami_3',
    accentColor: '#D97706',
  },
  {
    id: 4,
    title: 'Un drôle de sentiment',
    paragraphs: [
      'Au début, Timo se sent flatté que Marco veuille faire équipe avec lui. Il suit Marco sur le sentier mauve.',
      'Mais en se retournant, il voit Éloa qui marche seule, un peu triste. Ça lui fait un petit nœud dans le ventre.',
    ],
    touchCue: 'Touche Timo qui se retourne vers Éloa.',
    sceneKey: 'sp_ami_4',
    accentColor: '#64748B',
  },
  {
    id: 5,
    title: '« Donne-moi ta gourde ! »',
    paragraphs: [
      'Plus loin, Marco veut garder tous les cristaux pour lui et demande à Timo de porter son gros sac tout seul.',
      'Quand Timo demande une gorgée d’eau spatiale, Marco secoue la tête :',
    ],
    dialogue: '« Non, c’est ma gourde ! Et dépêche-toi, sinon je continue la mission sans toi ! »',
    touchCue: 'Touche Marco qui garde tout pour lui.',
    sceneKey: 'sp_ami_5',
    accentColor: '#DC2626',
  },
  {
    id: 6,
    title: 'La botte coincée dans le cratère',
    paragraphs: [
      'Soudain, en portant le sac trop lourd, Timo glisse dans un petit cratère de sable doux et sa botte se coince entre deux pierres !',
      '« Marco ! Aide-moi, s’il te plaît ! » appelle Timo.',
    ],
    touchCue: 'Touche Timo dans le cratère pour voir ce qui se passe.',
    sceneKey: 'sp_ami_6',
    accentColor: '#B45309',
  },
  {
    id: 7,
    title: 'Marco continue sans se retourner',
    paragraphs: [
      'Marco regarde sa montre et hausse les épaules :',
    ],
    dialogue: '« Trop tard, je veux arriver premier au vaisseau ! Débrouille-toi ! »',
    touchCue: 'Touche Marco qui s’éloigne sans aider Timo.',
    sceneKey: 'sp_ami_7',
    accentColor: '#475569',
  },
  {
    id: 8,
    title: 'Éloa arrive à la rescousse',
    paragraphs: [
      'Timo se sent tout triste et abandonné. Mais quelques secondes plus tard, il entend des pas rapides : c’est Éloa !',
      'Elle s’agenouille près du cratère et lui tend immédiatement ses deux mains.',
    ],
    dialogue: '« Ne t’inquiète pas Timo, je suis là ! On va dégager ta botte ensemble. »',
    touchCue: 'Touche Éloa pour aider Timo à sortir du cratère !',
    sceneKey: 'sp_ami_8',
    accentColor: '#0F766E',
  },
  {
    id: 9,
    title: 'Partager et prendre soin',
    paragraphs: [
      'Une fois Timo sorti, Éloa vérifie qu’il n’a pas mal, lui tend sa gourde d’eau fraîche et prend la moitié du matériel pour alléger son sac.',
      'Elle lui sourit sans lui reprocher de l’avoir laissée derrière tout à l’heure.',
    ],
    dialogue: '« Tiens, bois un peu. À deux, le chemin sera bien plus facile ! »',
    touchCue: 'Touche Éloa et Timo qui partagent la gourde et le sac.',
    sceneKey: 'sp_ami_9',
    accentColor: '#2F855A',
  },
  {
    id: 10,
    title: 'Timo comprend la vérité',
    paragraphs: [
      'En marchant côte à côte, une petite lumière s’allume dans la tête de Timo. Il a compris la différence !',
      'Quelqu’un qui exclut les autres, qui commande et qui abandonne en chemin n’agit pas comme un vrai ami.',
    ],
    dialogue: '« Pardon Éloa d’être parti sans toi au début. Un vrai ami, c’est quelqu’un qui aide, qui partage et qui respecte… comme toi ! »',
    touchCue: 'Touche le cœur lumineux entre Timo et Éloa !',
    sceneKey: 'sp_ami_10',
    accentColor: '#0F766E',
  },
  {
    id: 11,
    title: 'Trois cristaux trouvés ensemble',
    paragraphs: [
      'En unissant leurs idées, Timo repère un cristal caché sur une arche et Éloa l’éclaire avec sa lampe.',
      'En quelques minutes, ils trouvent les trois cristaux de lumière !',
    ],
    touchCue: 'Touche les trois cristaux lumineux pour les récolter ensemble !',
    sceneKey: 'sp_ami_11',
    accentColor: '#D97706',
  },
  {
    id: 12,
    title: 'Marco réalise son erreur',
    paragraphs: [
      'Devant le vaisseau, Marco attend tout seul, bredouille et un peu gêné. Il voit Timo et Éloa revenir en riant.',
      '« Vous avez réussi ensemble… Moi tout seul, je n’ai pas réussi. Pardon de vous avoir laissés de côté », dit-il tout bas.',
    ],
    touchCue: 'Touche Marco qui vient s’excuser auprès de Timo et Éloa.',
    sceneKey: 'sp_ami_12',
    accentColor: '#2B6CB0',
  },
  {
    id: 13,
    title: 'La vraie amitié',
    paragraphs: [
      'Timo et Éloa lui proposent de revenir dans l’équipe à condition que chacun écoute, partage et n’exclue plus personne.',
      'Sur la Planète Mystère, Timo a découvert le plus précieux des trésors : reconnaître et être un vrai ami.',
    ],
    touchCue: 'Touche les trois explorateurs réunis devant le vaisseau lumineux !',
    sceneKey: 'sp_ami_13',
    accentColor: '#0F766E',
  },
];
