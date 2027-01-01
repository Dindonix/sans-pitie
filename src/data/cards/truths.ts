import type { CardDefinition } from '../../types/card'

export const TRUTHS: CardDefinition[] = [
  {
    id: 'le-confessionnal',
    kind: 'verite',
    fr: {
      title: 'Le confessionnal',
      text: '{A}, quelle est la chose la plus mesquine que tu aies faite cette année ?',
      outcomes: [
        '{A} répond : {A} distribue {2g}',
        '{A} refuse : {A} prend {3g}',
      ],
    },
    en: {
      title: 'The confessional',
      text: "{A}, what is the pettiest thing you've done this year?",
      outcomes: [
        '{A} answers: {A} gives out {2g}',
        '{A} refuses: {A} takes {3g}',
      ],
    },
  },
  {
    id: 'premiere-impression',
    kind: 'verite',
    fr: {
      title: 'Première impression',
      text: '{A}, raconte ta toute première impression de {B}. La vraie.',
      outcomes: [
        "C'était flatteur : {A} prend {1g}",
        'Ça pique : {B} distribue {3g}',
      ],
    },
    en: {
      title: 'First impression',
      text: '{A}, tell us your very first impression of {B}. The real one.',
      outcomes: [
        'It was flattering: {A} takes {1g}',
        'It stings: {B} gives out {3g}',
      ],
    },
  },
  {
    id: 'le-prix',
    kind: 'verite',
    fr: {
      title: 'Le prix',
      text: "{A}, pour combien d'argent tu supprimerais le numéro de {B} pour toujours ?",
      outcomes: [
        'Moins de 1 000 € : {A} prend {3g}',
        'Plus : {B} est ému et prend {1g}',
      ],
    },
    en: {
      title: 'The price',
      text: "{A}, how much money would it take for you to delete {B}'s number forever?",
      outcomes: [
        'Less than €1,000: {A} takes {3g}',
        'More: {B} is touched and takes {1g}',
      ],
    },
  },
  {
    id: 'l-historique',
    kind: 'verite',
    fr: {
      title: "L'historique",
      text: '{A}, quelle est la recherche la plus gênante que tu aies faite en ligne ce mois-ci ?',
      outcomes: [
        '{A} répond : {A} distribue {2g}',
        '{A} refuse : {A} prend {3g}',
      ],
    },
    en: {
      title: 'Search history',
      text: "{A}, what is the most embarrassing thing you've searched online this month?",
      outcomes: [
        '{A} answers: {A} gives out {2g}',
        '{A} refuses: {A} takes {3g}',
      ],
    },
  },
  {
    id: 'la-note',
    kind: 'verite',
    fr: {
      title: 'La note',
      text: '{A}, note de 1 à 10 le style vestimentaire de {B} ce soir, et justifie.',
      outcomes: [
        'Moins de 6 : {B} distribue {3g}',
        '6 ou plus : {A} prend {1g}',
      ],
    },
    en: {
      title: 'The rating',
      text: "{A}, rate {B}'s outfit tonight from 1 to 10, and explain.",
      outcomes: [
        'Less than 6: {B} gives out {3g}',
        '6 or more: {A} takes {1g}',
      ],
    },
  },
  {
    id: 'le-secret-de-table',
    kind: 'verite',
    fr: {
      title: 'Le secret de table',
      text: "{A}, quel est ton défaut que personne ici n'a remarqué, selon toi ?",
      outcomes: [
        "Tout le monde l'avait remarqué : {A} prend {3g}",
        "Personne ne l'avait remarqué : {A} distribue {3g}",
      ],
    },
    en: {
      title: 'Hidden flaw',
      text: '{A}, which of your flaws do you think nobody here has noticed?',
      outcomes: [
        'Everyone had noticed: {A} takes {3g}',
        'Nobody had noticed: {A} gives out {3g}',
      ],
    },
  },
  {
    id: 'mission-secrete',
    kind: 'verite',
    action: 'secret',
    fr: {
      title: 'Mission secrète',
      text: 'Ne lis pas la suite à voix haute. Découvre ta mission en secret, puis exécute-la. Tu révéleras tout à la fin.',
      outcomes: [
        'Mission réussie : tu distribues {3g}',
        'Démasqué avant la fin : tu prends {2g}',
      ],
      mission: "Pose une question banale à {A}. Quelle que soit sa réponse, aie l'air profondément choqué pendant 10 secondes.",
    },
    en: {
      title: 'Secret mission',
      text: 'Do not read the rest out loud. Discover your mission in secret, then carry it out. You will reveal everything at the end.',
      outcomes: [
        'Mission accomplished: you give out {3g}',
        'Found out before the end: you take {2g}',
      ],
      mission: 'Ask {A} an ordinary question. Whatever they answer, look deeply shocked for 10 seconds.',
    },
  },
  {
    id: 'mission-secrete-2',
    kind: 'verite',
    action: 'secret',
    fr: {
      title: 'Mission secrète',
      text: 'Ne lis pas la suite à voix haute. Découvre ta mission en secret, puis exécute-la. Tu révéleras tout à la fin.',
      outcomes: [
        'Mission réussie : tu distribues {3g}',
        'Démasqué avant la fin : tu prends {2g}',
      ],
      mission: "Fais bâiller quelqu'un en moins d'une minute, sans dire un mot.",
    },
    en: {
      title: 'Secret mission',
      text: 'Do not read the rest out loud. Discover your mission in secret, then carry it out. You will reveal everything at the end.',
      outcomes: [
        'Mission accomplished: you give out {3g}',
        'Found out before the end: you take {2g}',
      ],
      mission: 'Make someone yawn in less than a minute, without saying a word.',
    },
  },
  {
    id: 'mission-secrete-3',
    kind: 'verite',
    action: 'secret',
    fr: {
      title: 'Mission secrète',
      text: 'Ne lis pas la suite à voix haute. Découvre ta mission en secret, puis exécute-la. Tu révéleras tout à la fin.',
      outcomes: [
        'Mission réussie : tu distribues {3g}',
        'Démasqué avant la fin : tu prends {2g}',
      ],
      mission: "Fais des compliments de plus en plus bizarres à {A}, jusqu'à ce que quelqu'un réagisse. Il t'en faut au moins trois.",
    },
    en: {
      title: 'Secret mission',
      text: 'Do not read the rest out loud. Discover your mission in secret, then carry it out. You will reveal everything at the end.',
      outcomes: [
        'Mission accomplished: you give out {3g}',
        'Found out before the end: you take {2g}',
      ],
      mission: 'Give {A} weirder and weirder compliments until someone reacts. You need at least three.',
    },
  },
  {
    id: 'mission-secrete-4',
    kind: 'verite',
    action: 'secret',
    fr: {
      title: 'Mission secrète',
      text: 'Ne lis pas la suite à voix haute. Découvre ta mission en secret, puis exécute-la. Tu révéleras tout à la fin.',
      outcomes: [
        'Mission réussie : tu distribues {3g}',
        'Démasqué avant la fin : tu prends {2g}',
      ],
      mission: 'Lance un applaudissement sans raison. Le but : que tout le monde applaudisse avec toi.',
    },
    en: {
      title: 'Secret mission',
      text: 'Do not read the rest out loud. Discover your mission in secret, then carry it out. You will reveal everything at the end.',
      outcomes: [
        'Mission accomplished: you give out {3g}',
        'Found out before the end: you take {2g}',
      ],
      mission: 'Start clapping for no reason. The goal: get everyone to clap with you.',
    },
  },
  {
    id: 'la-machine-a-remonter',
    kind: 'verite',
    fr: {
      title: 'La machine à remonter le temps',
      text: '{A}, tu peux envoyer un SMS de cinq mots à la personne que tu étais à 16 ans. Tu écris quoi ?',
      outcomes: [
        'Le groupe est ému : {A} distribue {2g}',
        'Plus de cinq mots : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Time machine',
      text: '{A}, you can send a five-word text to yourself at 16. What do you write?',
      outcomes: [
        'The group is moved: {A} gives out {2g}',
        'More than five words: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-talent-cache',
    kind: 'verite',
    fr: {
      title: 'Le talent caché',
      text: '{A}, quel est ton talent le plus inutile ? Démonstration immédiate.',
      outcomes: [
        'Talent confirmé : {A} distribue {3g}',
        'Arnaque : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Hidden talent',
      text: '{A}, what is your most useless talent? Show us right now.',
      outcomes: [
        'Talent confirmed: {A} gives out {3g}',
        'What a scam: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'la-playlist-de-la-honte',
    kind: 'verite',
    fr: {
      title: 'La playlist de la honte',
      text: "{A}, quelle chanson tu écoutes en secret, sans l'assumer ?",
      outcomes: [
        "Quelqu'un l'assume avec {A} : ils distribuent {2g} chacun",
        'Personne : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Playlist of shame',
      text: '{A}, which song do you secretly listen to, but would never admit?',
      outcomes: [
        'Someone admits it with {A}: they each give out {2g}',
        'Nobody: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'echange-de-vies',
    kind: 'verite',
    fr: {
      title: 'Échange de vies',
      text: '{A}, avec qui ici tu échangerais ta vie pendant une semaine, et tu ferais quoi en premier ?',
      outcomes: ['La personne choisie distribue {2g}'],
    },
    en: {
      title: 'Life swap',
      text: '{A}, who here would you swap lives with for a week, and what would you do first?',
      outcomes: ['The chosen person gives out {2g}'],
    },
  },
  {
    id: 'objet-trouve',
    kind: 'verite',
    fr: {
      title: 'Objet trouvé',
      text: '{A}, si la police vidait ta table de nuit, quel objet demanderait une explication ?',
      outcomes: [
        '{A} explique : {A} distribue {2g}',
        '{A} refuse : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Lost property',
      text: '{A}, if the police emptied your bedside table, which item would need an explanation?',
      outcomes: [
        '{A} explains: {A} gives out {2g}',
        '{A} refuses: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-faux-pas',
    kind: 'verite',
    fr: {
      title: 'Le pire cadeau',
      text: '{A}, raconte le pire cadeau que tu aies offert ou reçu.',
      outcomes: [
        'Le groupe grimace : {A} distribue {2g}',
        'Cadeau correct : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The worst present',
      text: "{A}, tell us about the worst present you've ever given or received.",
      outcomes: [
        'The group winces: {A} gives out {2g}',
        'It was a decent present: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'carriere-alternative',
    kind: 'verite',
    fr: {
      title: 'Carrière alternative',
      text: '{A}, quel métier ferait {B} dans un univers parallèle ? Justifie.',
      outcomes: [
        "{B} est d'accord : vous distribuez {1g} chacun",
        "{B} n'est pas d'accord : {A} prend {2g}",
      ],
    },
    en: {
      title: 'Alternative career',
      text: '{A}, what would {B} do for a living in a parallel universe? Explain.',
      outcomes: [
        '{B} agrees: you each give out {1g}',
        '{B} disagrees: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'plaisir-coupable',
    kind: 'verite',
    fr: {
      title: 'Plaisir coupable',
      text: '{A}, quelle émission tu regardes en cachette ?',
      outcomes: [
        "Quelqu'un d'autre la regarde : il prend {2g}",
        'Personne : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Guilty pleasure',
      text: '{A}, which show do you secretly watch?',
      outcomes: [
        'Someone else watches it: they take {2g}',
        'Nobody: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'peur-ridicule',
    kind: 'verite',
    fr: {
      title: 'Peur ridicule',
      text: '{A}, quelle est ta peur la plus irrationnelle ?',
      outcomes: [
        'Le groupe compatit : {A} distribue {2g}',
        'Le groupe se moque : {A} prend {1g}',
      ],
    },
    en: {
      title: 'Ridiculous fear',
      text: '{A}, what is your most irrational fear?',
      outcomes: [
        'The group sympathises: {A} gives out {2g}',
        'The group makes fun of it: {A} takes {1g}',
      ],
    },
  },
  {
    id: 'le-jour-de-trop',
    kind: 'verite',
    fr: {
      title: 'Le jour de trop',
      text: '{A}, si tu pouvais effacer une journée de ta mémoire, laquelle ?',
      outcomes: [
        '{A} raconte : {A} distribue {3g}',
        '{A} préfère se taire : {A} prend {2g}',
      ],
    },
    en: {
      title: 'One day too many',
      text: '{A}, if you could erase one day from your memory, which one would it be?',
      outcomes: [
        '{A} tells the story: {A} gives out {3g}',
        '{A} would rather not say: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'cinq-etoiles',
    kind: 'verite',
    fr: {
      title: 'Cinq étoiles',
      text: "{A}, rédige un avis en ligne sur {B}, comme si c'était un meuble : une note sur 5 et un commentaire.",
      outcomes: [
        '{B} rit : {A} distribue {2g}',
        '{B} ne rit pas : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Five stars',
      text: '{A}, write an online review of {B} as if they were a piece of furniture: a rating out of 5 and a comment.',
      outcomes: [
        '{B} laughs: {A} gives out {2g}',
        '{B} does not laugh: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'premiere-fois',
    kind: 'verite',
    fr: {
      title: 'Première bêtise',
      text: '{A}, raconte la toute première bêtise dont tu te souviens. Tu avais quel âge ?',
      outcomes: [
        '8 ans ou moins : {A} distribue {2g}',
        'Plus de 8 ans : {A} prend {2g}',
      ],
    },
    en: {
      title: 'First mischief',
      text: '{A}, tell us about the very first naughty thing you remember doing. How old were you?',
      outcomes: [
        '8 or younger: {A} gives out {2g}',
        'Older than 8: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-talisman',
    kind: 'verite',
    fr: {
      title: 'Le talisman',
      text: '{A}, quel objet tu gardes sans raison valable depuis des années ?',
      outcomes: [
        'Le groupe comprend : {A} distribue {2g}',
        'À jeter : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The lucky charm',
      text: '{A}, what object have you kept for years for no good reason?',
      outcomes: [
        'The group understands: {A} gives out {2g}',
        'It belongs in the bin: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'conseil-empoisonne',
    kind: 'verite',
    fr: {
      title: 'Conseil empoisonné',
      text: '{A}, quel est le pire conseil que tu aies donné à un ami ?',
      outcomes: [
        "L'ami en question est ici : il distribue {3g}",
        "Il n'est pas là : {A} prend {2g}",
      ],
    },
    en: {
      title: 'Poisoned advice',
      text: "{A}, what is the worst advice you've ever given a friend?",
      outcomes: [
        'That friend is here: they give out {3g}',
        'They are not here: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'rumeur',
    kind: 'verite',
    fr: {
      title: 'Rumeur',
      text: '{A}, invente une rumeur crédible sur {B}. {B} la confirme ou la dément.',
      outcomes: [
        'Le groupe y croit : {A} distribue {2g}',
        "C'est trop gros : {A} prend {2g}",
      ],
    },
    en: {
      title: 'The rumour',
      text: '{A}, invent a believable rumour about {B}. {B} confirms or denies it.',
      outcomes: [
        'The group believes it: {A} gives out {2g}',
        'It is too much: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'la-devise',
    kind: 'verite',
    fr: {
      title: 'Le titre de film',
      text: '{A}, résume la vie amoureuse de ce groupe avec un titre de film, vrai ou inventé.',
      outcomes: [
        'Éclat de rire général : {A} distribue {3g}',
        'Petit silence : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The movie title',
      text: "{A}, sum up this group's love life with a movie title, real or made up.",
      outcomes: [
        'Everyone bursts out laughing: {A} gives out {3g}',
        'A small silence: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-menu',
    kind: 'verite',
    fr: {
      title: 'Le menu',
      text: "{A}, décris ta personnalité comme un plat au menu d'un restaurant étoilé.",
      outcomes: [
        'Le groupe en commanderait : {A} distribue {2g}',
        'Renvoyé en cuisine : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The menu',
      text: '{A}, describe your personality as a dish on the menu of a fancy restaurant.',
      outcomes: [
        'The group would order it: {A} gives out {2g}',
        'Sent back to the kitchen: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'dans-dix-ans',
    kind: 'verite',
    fr: {
      title: 'Dans dix ans',
      text: '{A}, où sera {B} dans dix ans ? Sois précis.',
      outcomes: [
        "{B} est d'accord : vous distribuez {1g} chacun",
        "{B} n'est pas d'accord : {A} prend {2g}",
      ],
    },
    en: {
      title: 'In ten years',
      text: '{A}, where will {B} be in ten years? Be specific.',
      outcomes: [
        '{B} agrees: you each give out {1g}',
        '{B} disagrees: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'objet-du-crime',
    kind: 'verite',
    fr: {
      title: 'Objet du crime',
      text: "{A}, qu'est-ce que tu as emprunté sans jamais le rendre ?",
      outcomes: [
        'Le propriétaire est ici : {A} prend {3g}',
        "Il n'est pas là : {A} prend {2g}",
      ],
    },
    en: {
      title: 'The evidence',
      text: '{A}, what did you borrow and never give back?',
      outcomes: [
        'The owner is here: {A} takes {3g}',
        'They are not here: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'ma-grande-cause',
    kind: 'verite',
    fr: {
      title: 'Ma grande cause',
      text: '{A}, quel combat totalement inutile tu mènes dans la vie ?',
      outcomes: [
        "Quelqu'un rejoint {A} : ils distribuent {2g} chacun",
        'Personne : {A} prend {2g}',
      ],
    },
    en: {
      title: 'My great cause',
      text: '{A}, which completely pointless battle are you fighting in life?',
      outcomes: [
        'Someone joins {A}: they each give out {2g}',
        'Nobody: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-message-fantome',
    kind: 'verite',
    fr: {
      title: 'Le message fantôme',
      text: '{A}, à qui tu dois une réponse depuis trop longtemps ?',
      outcomes: [
        '{A} avoue : {A} distribue {2g}',
        '{A} esquive : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The ghosted message',
      text: '{A}, who have you owed a reply to for far too long?',
      outcomes: [
        '{A} confesses: {A} gives out {2g}',
        '{A} dodges the question: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'agent-double',
    kind: 'verite',
    action: 'secret',
    fr: {
      title: 'Agent double',
      text: 'Ne lis pas la suite à voix haute. Découvre ta mission en secret, puis exécute-la. Tu révéleras tout à la fin.',
      outcomes: [
        'Mission réussie : tu distribues {3g}',
        'Démasqué avant la fin : tu prends {2g}',
      ],
      mission: "Parle pendant une minute en glissant le mot « pamplemousse » deux fois, l'air de rien.",
    },
    en: {
      title: 'Double agent',
      text: 'Do not read the rest out loud. Discover your mission in secret, then carry it out. You will reveal everything at the end.',
      outcomes: [
        'Mission accomplished: you give out {3g}',
        'Found out before the end: you take {2g}',
      ],
      mission: 'Talk for a minute and slip in the word "grapefruit" twice, as if it were nothing.',
    },
  },
  {
    id: 'operation-silence',
    kind: 'verite',
    action: 'secret',
    fr: {
      title: 'Opération silence',
      text: 'Ne lis pas la suite à voix haute. Découvre ta mission en secret, puis exécute-la. Tu révéleras tout à la fin.',
      outcomes: [
        'Mission réussie : tu distribues {3g}',
        'Démasqué avant la fin : tu prends {2g}',
      ],
      mission: 'Imite discrètement tous les gestes de {A}. Le but : tenir 30 secondes sans que personne ne le remarque.',
    },
    en: {
      title: 'Operation silence',
      text: 'Do not read the rest out loud. Discover your mission in secret, then carry it out. You will reveal everything at the end.',
      outcomes: [
        'Mission accomplished: you give out {3g}',
        'Found out before the end: you take {2g}',
      ],
      mission: 'Discreetly copy every move {A} makes. The goal: last 30 seconds without anyone noticing.',
    },
  },
]
