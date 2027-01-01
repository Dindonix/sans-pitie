import type { CardDefinition } from '../../types/card'

export const DUELS: CardDefinition[] = [
  {
    id: 'le-bluff',
    kind: 'duel',
    fr: {
      title: 'Le bluff',
      text: '{A} et {B}, annoncez chacun un total de 0 à 10. Puis, au compte de 3, montrez chacun de 0 à 5 doigts et additionnez.',
      outcomes: [
        'Le plus proche du total distribue {3g}',
        "L'autre prend {2g}",
      ],
    },
    en: {
      title: 'The bluff',
      text: '{A} and {B}, each announce a total from 0 to 10. Then, on the count of 3, each show 0 to 5 fingers and add them up.',
      outcomes: [
        'The closest to the total gives out {3g}',
        'The other takes {2g}',
      ],
    },
  },
  {
    id: 'alphabet',
    kind: 'duel',
    timer: 30,
    fr: {
      title: 'Insultes de grand-mère',
      text: '{A} contre {B} : chacun son tour, dites une insulte de grand-mère. « Saperlipopette » est déjà prise.',
      outcomes: [
        'Le premier qui sèche ou répète prend {3g}',
        'Personne ne sèche : vous distribuez {1g} chacun',
      ],
    },
    en: {
      title: "Grandma's insults",
      text: '{A} against {B}: take turns saying an insult a grandma would use. "Fiddlesticks" is already taken.',
      outcomes: [
        'The first to get stuck or repeat takes {3g}',
        'Nobody gets stuck: you each give out {1g}',
      ],
    },
  },
  {
    id: 'la-statue',
    kind: 'duel',
    timer: 45,
    fr: {
      title: 'La statue',
      text: '{A} et {B}, ne bougez plus. Le groupe commente votre pose comme au musée.',
      outcomes: [
        'Le premier qui bouge ou rit prend {3g}',
        'Personne ne craque : vous distribuez {2g} chacun',
      ],
    },
    en: {
      title: 'The statue',
      text: '{A} and {B}, freeze. The group comments on your pose as if in a museum.',
      outcomes: [
        'The first to move or laugh takes {3g}',
        'Nobody cracks: you each give out {2g}',
      ],
    },
  },
  {
    id: 'le-vendeur',
    kind: 'duel',
    timer: 20,
    fr: {
      title: 'Le vendeur',
      text: '{A} essaie de vendre une chaussette sale au groupe, puis {B} fait pareil. 20 secondes chacun.',
      outcomes: ['Le groupe vote : le moins convaincant prend {2g}'],
    },
    en: {
      title: 'The salesperson',
      text: '{A} tries to sell a dirty sock to the group, then {B} does the same. 20 seconds each.',
      outcomes: ['The group votes: the less convincing takes {2g}'],
    },
  },
  {
    id: 'ni-une-ni-deux',
    kind: 'duel',
    fr: {
      title: 'Ni une ni deux',
      text: "{A} et {B}, comptez jusqu'à 20, un nombre chacun. Remplacez chaque multiple de 3 (3, 6, 9…) par « cocorico ».",
      outcomes: [
        'Celui qui se trompe prend {2g}',
        'Sans faute : vous distribuez {2g} chacun',
      ],
    },
    en: {
      title: 'Easy as 1, 2, quack',
      text: '{A} and {B}, count to 20, one number each. Replace every multiple of 3 (3, 6, 9…) with "quack".',
      outcomes: [
        'Whoever gets it wrong takes {2g}',
        'No mistakes: you each give out {2g}',
      ],
    },
  },
  {
    id: 'le-bras-de-fer',
    kind: 'duel',
    fr: {
      title: 'Le bras de fer',
      text: '{A} contre {B}, bras de fer de la main faible.',
      outcomes: [
        'Le perdant prend {2g}',
        'Le gagnant distribue {2g}',
      ],
    },
    en: {
      title: 'Arm wrestling',
      text: '{A} against {B}, arm wrestling with your weaker hand.',
      outcomes: [
        'The loser takes {2g}',
        'The winner gives out {2g}',
      ],
    },
  },
  {
    id: 'le-miroir',
    kind: 'duel',
    timer: 30,
    fr: {
      title: 'Le miroir',
      text: '{A} bouge au ralenti, {B} copie chaque geste comme un miroir. Inversez à la moitié du temps.',
      outcomes: [
        'Le premier qui rit prend {2g}',
        'Personne ne rit : vous distribuez {1g} chacun',
      ],
    },
    en: {
      title: 'The mirror',
      text: '{A} moves in slow motion, {B} copies every move like a mirror. Swap halfway through.',
      outcomes: [
        'The first to laugh takes {2g}',
        'Nobody laughs: you each give out {1g}',
      ],
    },
  },
  {
    id: 'battle-de-slogans',
    kind: 'duel',
    fr: {
      title: 'Battle de slogans',
      text: "{A} et {B}, inventez chacun un slogan publicitaire pour vendre l'autre.",
      outcomes: ['Le groupe vote : le meilleur slogan distribue {3g}'],
    },
    en: {
      title: 'Slogan battle',
      text: '{A} and {B}, each invent an advertising slogan to sell the other.',
      outcomes: ['The group votes: the best slogan gives out {3g}'],
    },
  },
  {
    id: 'question-contre-question',
    kind: 'duel',
    timer: 45,
    fr: {
      title: 'Question contre question',
      text: '{A} et {B}, tenez une conversation uniquement avec des questions.',
      outcomes: [
        'Le premier qui dit autre chose prend {2g}',
        'Aucune erreur : vous distribuez {2g} chacun',
      ],
    },
    en: {
      title: 'Question for question',
      text: '{A} and {B}, have a conversation using only questions.',
      outcomes: [
        'The first to say anything else takes {2g}',
        'No mistakes: you each give out {2g}',
      ],
    },
  },
  {
    id: 'bruitages',
    kind: 'duel',
    fr: {
      title: 'Bruitages',
      text: '{A} et {B}, chacun son tour, imitez un appareil électroménager. Le groupe devine.',
      outcomes: ['Le plus vite deviné distribue {2g}'],
    },
    en: {
      title: 'Sound effects',
      text: '{A} and {B}, take turns imitating a household appliance. The group guesses.',
      outcomes: ['The one guessed fastest gives out {2g}'],
    },
  },
  {
    id: 'eternuement',
    kind: 'duel',
    fr: {
      title: 'Éternuement',
      text: "{A} contre {B} : qui simule l'éternuement le plus théâtral ?",
      outcomes: ['Le groupe vote : le perdant prend {2g}'],
    },
    en: {
      title: 'The sneeze',
      text: '{A} against {B}: who can fake the most dramatic sneeze?',
      outcomes: ['The group votes: the loser takes {2g}'],
    },
  },
  {
    id: 'surenchere',
    kind: 'duel',
    fr: {
      title: 'Surenchère',
      text: '{A} et {B}, racontez vos galères de transport, une phrase chacun son tour. Chaque phrase doit être pire que la précédente.',
      outcomes: ["Le premier à court d'idées prend {2g}"],
    },
    en: {
      title: 'It gets worse',
      text: '{A} and {B}, take turns telling your travel nightmares, one sentence each. Every sentence must be worse than the last.',
      outcomes: ['The first to run out of ideas takes {2g}'],
    },
  },
  {
    id: 'pokerface',
    kind: 'duel',
    fr: {
      title: 'Pokerface',
      text: '{A}, dis une phrase tragique avec le sourire. {B}, dis une phrase joyeuse en pleurant.',
      outcomes: ['Le groupe vote : le meilleur acteur distribue {2g}'],
    },
    en: {
      title: 'Poker face',
      text: '{A}, say something tragic with a smile. {B}, say something joyful while crying.',
      outcomes: ['The group votes: the best actor gives out {2g}'],
    },
  },
  {
    id: 'le-traducteur',
    kind: 'duel',
    timer: 30,
    fr: {
      title: 'Le traducteur',
      text: '{A} parle dans une langue inventée, {B} traduit chaque phrase avec le plus grand sérieux.',
      outcomes: [
        'Le premier qui rit prend {2g}',
        'Personne ne rit : vous distribuez {1g} chacun',
      ],
    },
    en: {
      title: 'The interpreter',
      text: '{A} speaks a made-up language, {B} translates every sentence with the utmost seriousness.',
      outcomes: [
        'The first to laugh takes {2g}',
        'Nobody laughs: you each give out {1g}',
      ],
    },
  },
  {
    id: 'rime-riche',
    kind: 'duel',
    fr: {
      title: 'Rime riche',
      text: "{A} et {B}, moquez-vous de l'autre en rimes, une phrase chacun son tour. Trois tours.",
      outcomes: ['Le groupe vote : le perdant prend {2g}'],
    },
    en: {
      title: 'Rap battle',
      text: '{A} and {B}, tease each other in rhyme, one line at a time. Three rounds.',
      outcomes: ['The group votes: the loser takes {2g}'],
    },
  },
  {
    id: 'main-chaude',
    kind: 'duel',
    fr: {
      title: 'Main chaude',
      text: '{A}, pose tes mains sur celles de {B}, paumes contre paumes. {B} essaie trois fois de taper doucement le dos de tes mains.',
      outcomes: [
        'Touché : {A} prend {2g}',
        'Trois esquives : {A} distribue {2g}',
      ],
    },
    en: {
      title: 'Hot hands',
      text: "{A}, rest your hands on {B}'s, palm to palm. {B} tries three times to gently tap the back of your hands.",
      outcomes: [
        'Hit: {A} takes {2g}',
        'Three dodges: {A} gives out {2g}',
      ],
    },
  },
  {
    id: 'mot-de-passe',
    kind: 'duel',
    timer: 30,
    fr: {
      title: 'Mot de passe',
      text: '{A}, fais deviner un film à {B} avec trois mots seulement, sans aucun mot du titre.',
      outcomes: [
        'Trouvé : vous distribuez {2g} chacun',
        'Raté : vous prenez {1g} chacun',
      ],
    },
    en: {
      title: 'Password',
      text: '{A}, make {B} guess a movie with only three words, none of them from the title.',
      outcomes: [
        'Guessed: you each give out {2g}',
        'Missed: you each take {1g}',
      ],
    },
  },
  {
    id: 'negociation',
    kind: 'duel',
    timer: 30,
    fr: {
      title: 'Négociation',
      text: '{A}, tu veux dormir 10 minutes de plus. {B}, tu joues son réveil et tu refuses. Négociez.',
      outcomes: ['Le groupe vote : le gagnant distribue {2g}'],
    },
    en: {
      title: 'The negotiation',
      text: '{A}, you want to sleep 10 more minutes. {B}, you play their alarm clock and you refuse. Negotiate.',
      outcomes: ['The group votes: the winner gives out {2g}'],
    },
  },
  {
    id: 'ralenti',
    kind: 'duel',
    timer: 20,
    fr: {
      title: 'Ralenti',
      text: '{A} et {B}, jouez une scène de combat de film au ralenti, sans vous toucher.',
      outcomes: [
        'Le groupe applaudit : vous distribuez {2g} chacun',
        'Malaise : vous prenez {1g} chacun',
      ],
    },
    en: {
      title: 'Slow motion',
      text: '{A} and {B}, act out a movie fight in slow motion, without touching each other.',
      outcomes: [
        'The group applauds: you each give out {2g}',
        'It is awkward: you each take {1g}',
      ],
    },
  },
  {
    id: 'le-juste-prix',
    kind: 'duel',
    fr: {
      title: 'Le juste prix',
      text: "Le groupe choisit un objet de la pièce dont quelqu'un connaît le prix. {A} et {B}, estimez-le chacun votre tour.",
      outcomes: ['Le plus éloigné prend {2g}'],
    },
    en: {
      title: 'The price is right',
      text: 'The group chooses an object in the room whose price someone knows. {A} and {B}, take turns guessing it.',
      outcomes: ['The furthest from the price takes {2g}'],
    },
  },
  {
    id: 'synonymes',
    kind: 'duel',
    fr: {
      title: 'Synonymes',
      text: '{A} contre {B} : chacun son tour, dites un synonyme de « fatigué ».',
      outcomes: ['Le premier qui sèche ou répète prend {2g}'],
    },
    en: {
      title: 'Synonyms',
      text: '{A} against {B}: take turns saying a synonym of "tired".',
      outcomes: ['The first to get stuck or repeat takes {2g}'],
    },
  },
  {
    id: 'double-vie',
    kind: 'duel',
    timer: 45,
    fr: {
      title: 'Vieux couple',
      text: '{A} et {B}, jouez un vieux couple qui choisit un melon au supermarché.',
      outcomes: [
        'Le premier qui rit ou sort du rôle prend {2g}',
        'Personne ne craque : vous distribuez {1g} chacun',
      ],
    },
    en: {
      title: 'Old couple',
      text: '{A} and {B}, play an old couple choosing a melon at the supermarket.',
      outcomes: [
        'The first to laugh or break character takes {2g}',
        'Nobody cracks: you each give out {1g}',
      ],
    },
  },
  {
    id: 'debat-absurde',
    kind: 'duel',
    timer: 60,
    action: 'pickOption',
    fr: {
      title: 'Débat absurde',
      text: 'Tire un sujet. {A} est pour, {B} est contre. Vous avez une minute pour convaincre le groupe.',
      outcomes: ['Le groupe vote : le perdant prend {2g}'],
      draw: {
        label: 'Tirer un sujet',
        options: [
          'Interdire les lundis',
          'Remplacer les voitures par des lamas',
          'Payer en camembert',
          'Sieste obligatoire',
          'Un jour férié par chat',
        ],
      },
    },
    en: {
      title: 'Absurd debate',
      text: 'Draw a topic. {A} is for, {B} is against. You have one minute to convince the group.',
      outcomes: ['The group votes: the loser takes {2g}'],
      draw: {
        label: 'Draw a topic',
        options: [
          'Ban Mondays',
          'Replace cars with llamas',
          'Pay with cheese',
          'Mandatory naps',
          'A public holiday for every cat',
        ],
      },
    },
  },
]
