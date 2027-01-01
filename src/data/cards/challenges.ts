import type { CardDefinition } from '../../types/card'

export const CHALLENGES: CardDefinition[] = [
  {
    id: 'le-doublage',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Le doublage',
      text: '{A} et {B}, discutez en bougeant les lèvres, sans aucun son. Les autres font vos voix.',
      outcomes: [
        'Le premier qui rit prend {2g}',
        'Personne ne rit : {A} et {B} distribuent {1g} chacun',
      ],
    },
    en: {
      title: 'Dubbing',
      text: '{A} and {B}, have a chat by moving your lips, without a sound. The others do your voices.',
      outcomes: [
        'The first to laugh takes {2g}',
        'Nobody laughs: {A} and {B} each give out {1g}',
      ],
    },
  },
  {
    id: 'la-notice',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'La notice',
      text: "{A}, explique comment faire des pâtes comme si c'était une scène de film d'horreur.",
      outcomes: [
        "Quelqu'un a frissonné : {A} distribue {3g}",
        'Personne : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Scary recipe',
      text: '{A}, explain how to cook pasta as if it were a scene from a horror movie.',
      outcomes: [
        'Someone shivered: {A} gives out {3g}',
        'Nobody did: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-commentateur',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Le commentateur',
      text: '{A}, commente en direct tout ce que fait {B}, comme une finale de Coupe du monde.',
      outcomes: [
        'Aucun blanc : {A} distribue {3g}',
        'Un blanc de plus de 3 secondes : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The commentator',
      text: '{A}, give a live commentary of everything {B} does, as if it were a World Cup final.',
      outcomes: [
        'No pauses: {A} gives out {3g}',
        'A pause of more than 3 seconds: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'l-accent',
    kind: 'defi',
    timer: 20,
    fr: {
      title: "L'accent",
      text: '{A}, le groupe te choisit un accent ou une voix. Raconte ta journée avec.',
      outcomes: [
        '{A} assume : {A} distribue {3g}',
        '{A} refuse : {A} prend {3g}',
      ],
    },
    en: {
      title: 'The accent',
      text: '{A}, the group chooses an accent or a voice for you. Use it to describe your day.',
      outcomes: [
        '{A} goes for it: {A} gives out {3g}',
        '{A} refuses: {A} takes {3g}',
      ],
    },
  },
  {
    id: 'le-tableau',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'La pub de parfum',
      text: "{A}, joue une pub de parfum avec le premier objet à portée de main. N'oublie pas d'inventer le nom du parfum.",
      outcomes: [
        "Le groupe l'achèterait : {A} distribue {2g}",
        'Bide total : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The perfume ad',
      text: "{A}, act out a perfume ad with the first object you can reach. Don't forget to invent the perfume's name.",
      outcomes: [
        'The group would buy it: {A} gives out {2g}',
        'Total flop: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'chaine-de-mots',
    kind: 'defi',
    fr: {
      title: 'Chaîne de mots',
      text: "Chacun son tour, dites un mot qui n'a aucun rapport avec le précédent. Le groupe cherche un lien entre les deux.",
      outcomes: [
        'Lien trouvé : celui qui a dit le mot prend {2g}',
        'Un tour complet sans lien : personne ne prend rien',
      ],
    },
    en: {
      title: 'Nothing in common',
      text: 'Take turns saying a word that has nothing to do with the previous one. The group looks for a link between the two.',
      outcomes: [
        'Link found: whoever said the word takes {2g}',
        'A full round without a link: nobody takes anything',
      ],
    },
  },
  {
    id: 'categorie',
    kind: 'defi',
    fr: {
      title: 'Catégorie',
      text: "Chacun son tour, dites une chose qu'on trouve dans une voiture mal rangée. {A} commence, 5 secondes chacun.",
      outcomes: ['Le premier qui sèche ou répète prend {3g}'],
    },
    en: {
      title: 'Category',
      text: 'Take turns naming something you would find in a messy car. {A} starts, 5 seconds each.',
      outcomes: ['The first to get stuck or repeat takes {3g}'],
    },
  },
  {
    id: 'categorie-2',
    kind: 'defi',
    fr: {
      title: 'Catégorie',
      text: "Chacun son tour, dites un prénom de quelqu'un que vous avez connu en primaire. {A} commence, 5 secondes chacun.",
      outcomes: ['Le premier qui sèche ou répète prend {2g}'],
    },
    en: {
      title: 'Category',
      text: 'Take turns naming someone you knew in primary school, first names only. {A} starts, 5 seconds each.',
      outcomes: ['The first to get stuck or repeat takes {2g}'],
    },
  },
  {
    id: 'le-detective',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Le détective',
      text: '{A} sort de la pièce. Le groupe y change un détail. À son retour, {A} a 30 secondes pour le trouver.',
      outcomes: [
        'Trouvé : {A} distribue {3g}',
        'Raté : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The detective',
      text: '{A} leaves the room. The group changes one detail in it. Back in the room, {A} has 30 seconds to find it.',
      outcomes: [
        'Found: {A} gives out {3g}',
        'Missed: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'la-bombe',
    kind: 'defi',
    action: 'bomb',
    fr: {
      title: 'La bombe',
      text: "Allume la mèche. Chacun dit une chose qu'on trouve au fond d'un sac, puis passe le téléphone à gauche. Interdit de répéter.",
      outcomes: ['Celui qui tient le téléphone quand il explose prend {2g}'],
    },
    en: {
      title: 'The bomb',
      text: 'Light the fuse. Each player says something you find at the bottom of a bag, then passes the phone to the left. No repeats.',
      outcomes: ['Whoever holds the phone when it explodes takes {2g}'],
    },
  },
  {
    id: 'la-bombe-2',
    kind: 'defi',
    action: 'bomb',
    fr: {
      title: 'La bombe',
      text: 'Allume la mèche. Chacun dit un plat qui se mange avec les doigts, puis passe le téléphone à gauche. Interdit de répéter.',
      outcomes: ['Celui qui tient le téléphone quand il explose prend {2g}'],
    },
    en: {
      title: 'The bomb',
      text: 'Light the fuse. Each player says a dish you eat with your fingers, then passes the phone to the left. No repeats.',
      outcomes: ['Whoever holds the phone when it explodes takes {2g}'],
    },
  },
  {
    id: 'la-bombe-3',
    kind: 'defi',
    action: 'bomb',
    fr: {
      title: 'La bombe',
      text: 'Allume la mèche. Chacun dit un métier qui finit en « -eur », puis passe le téléphone à gauche. Interdit de répéter.',
      outcomes: ['Celui qui tient le téléphone quand il explose prend {2g}'],
    },
    en: {
      title: 'The bomb',
      text: 'Light the fuse. Each player says a job that ends in "-er", then passes the phone to the left. No repeats.',
      outcomes: ['Whoever holds the phone when it explodes takes {2g}'],
    },
  },
  {
    id: 'la-bombe-4',
    kind: 'defi',
    action: 'bomb',
    fr: {
      title: 'La bombe',
      text: 'Allume la mèche. Chacun dit un mot qui rime avec « soirée », puis passe le téléphone à gauche. Interdit de répéter.',
      outcomes: ['Celui qui tient le téléphone quand il explose prend {2g}'],
    },
    en: {
      title: 'The bomb',
      text: 'Light the fuse. Each player says a word that rhymes with "night", then passes the phone to the left. No repeats.',
      outcomes: ['Whoever holds the phone when it explodes takes {2g}'],
    },
  },
  {
    id: 'vrai-ou-faux',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Vrai ou faux',
      text: "La tour Eiffel est plus grande en été qu'en hiver. Votez ensemble : pouce en haut pour vrai, pouce en bas pour faux.",
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: 'Vrai. Le fer se dilate à la chaleur, elle gagne quelques centimètres.',
    },
    en: {
      title: 'True or false',
      text: 'The Eiffel Tower is taller in summer than in winter. Vote together: thumbs up for true, thumbs down for false.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: 'True. Iron expands in the heat, so it gains a few centimetres.',
    },
  },
  {
    id: 'vrai-ou-faux-2',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Vrai ou faux',
      text: 'Les flamants roses naissent roses. Votez ensemble : pouce en haut pour vrai, pouce en bas pour faux.',
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: "Faux. Ils naissent gris, c'est leur nourriture qui les colore.",
    },
    en: {
      title: 'True or false',
      text: 'Flamingos are born pink. Vote together: thumbs up for true, thumbs down for false.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: 'False. They are born grey, and their food turns them pink.',
    },
  },
  {
    id: 'vrai-ou-faux-3',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Vrai ou faux',
      text: 'En botanique, la banane est une baie. Votez ensemble : pouce en haut pour vrai, pouce en bas pour faux.',
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: "Vrai. Et la fraise, elle, n'en est pas une.",
    },
    en: {
      title: 'True or false',
      text: 'In botany, a banana is a berry. Vote together: thumbs up for true, thumbs down for false.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: 'True. And a strawberry is not one.',
    },
  },
  {
    id: 'vrai-ou-faux-4',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Vrai ou faux',
      text: 'Les chauves-souris sont aveugles. Votez ensemble : pouce en haut pour vrai, pouce en bas pour faux.',
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: 'Faux. Elles voient, et beaucoup se repèrent aussi aux ultrasons.',
    },
    en: {
      title: 'True or false',
      text: 'Bats are blind. Vote together: thumbs up for true, thumbs down for false.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: 'False. They can see, and many also find their way with ultrasound.',
    },
  },
  {
    id: 'histoire-a-relais',
    kind: 'defi',
    timer: 60,
    fr: {
      title: 'Histoire à relais',
      text: 'Inventez une histoire à tour de rôle, trois mots chacun. {A} commence, et elle doit finir par un mariage.',
      outcomes: [
        'Celui qui bloque prend {2g}',
        'Pas de mariage à la fin du chrono : tout le monde prend {1g}',
      ],
    },
    en: {
      title: 'Relay story',
      text: 'Make up a story in turns, three words each. {A} starts, and it must end with a wedding.',
      outcomes: [
        'Whoever gets stuck takes {2g}',
        'No wedding when the timer ends: everyone takes {1g}',
      ],
    },
  },
  {
    id: 'synchro',
    kind: 'defi',
    fr: {
      title: 'Synchro',
      text: "{A} et {B}, au compte de 3, dites chacun un mot. Recommencez jusqu'à dire le même, en cinq essais maximum.",
      outcomes: [
        'Réussi : vous distribuez {3g} chacun',
        'Raté : vous prenez {1g} chacun',
      ],
    },
    en: {
      title: 'In sync',
      text: '{A} and {B}, on the count of 3, each say a word. Try again until you say the same one, five attempts at most.',
      outcomes: [
        'You did it: you each give out {3g}',
        'Failed: you each take {1g}',
      ],
    },
  },
  {
    id: 'meteo',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Météo',
      text: "{A}, présente la météo de l'humeur du groupe : qui est en plein soleil, qui est sous l'orage ?",
      outcomes: [
        'Bulletin crédible : {A} distribue {2g}',
        'Brouillard total : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Weather report',
      text: "{A}, present the forecast of the group's mood: who is in full sunshine, who is under a storm?",
      outcomes: [
        'Believable forecast: {A} gives out {2g}',
        'Total fog: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'documentaire',
    kind: 'defi',
    timer: 20,
    fr: {
      title: 'Documentaire',
      text: '{A}, décris {B} comme un animal sauvage dans un documentaire.',
      outcomes: [
        '{B} rit : {A} distribue {2g}',
        '{B} reste digne : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Wildlife documentary',
      text: '{A}, describe {B} as a wild animal in a documentary.',
      outcomes: [
        '{B} laughs: {A} gives out {2g}',
        '{B} stays dignified: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'tele-achat',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Télé-achat',
      text: 'Le groupe choisit un objet. {A}, vends-le en lui inventant trois fonctions.',
      outcomes: [
        "Quelqu'un l'achèterait : {A} distribue {2g}",
        'Invendu : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Teleshopping',
      text: 'The group chooses an object. {A}, sell it by inventing three features.',
      outcomes: [
        'Someone would buy it: {A} gives out {2g}',
        'No sale: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'la-photo-de-famille',
    kind: 'defi',
    timer: 20,
    fr: {
      title: 'La photo de famille',
      text: 'Posez tous comme pour un portrait royal de 1750. {A} est le peintre et corrige les poses.',
      outcomes: [
        'Le premier qui rit prend {2g}',
        'Personne ne rit : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Family portrait',
      text: 'Everyone poses for a royal portrait from 1750. {A} is the painter and corrects the poses.',
      outcomes: [
        'The first to laugh takes {2g}',
        'Nobody laughs: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'orchestre',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Orchestre',
      text: "{A} est chef d'orchestre et règle le volume avec les mains. Les autres font chacun un bruit différent, en rythme.",
      outcomes: ['Le premier qui rit ou perd le rythme prend {2g}'],
    },
    en: {
      title: 'The orchestra',
      text: '{A} is the conductor and controls the volume with their hands. The others each make a different sound, in rhythm.',
      outcomes: ['The first to laugh or lose the rhythm takes {2g}'],
    },
  },
  {
    id: 'trou-noir',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'Trou noir',
      text: "{A}, explique ce qu'est un trou noir comme à un enfant de 5 ans.",
      outcomes: [
        "L'enfant aurait compris : {A} distribue {2g}",
        'Il pleure : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Black hole',
      text: '{A}, explain what a black hole is as if to a 5-year-old.',
      outcomes: [
        'The child would have understood: {A} gives out {2g}',
        'The child is crying: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'conte-de-fees',
    kind: 'defi',
    fr: {
      title: 'Conte de fées',
      text: "Racontez le Petit Chaperon rouge version film d'action, une phrase chacun son tour. {A} commence.",
      outcomes: ['Celui qui bloque prend {2g}'],
    },
    en: {
      title: 'Fairy tale',
      text: 'Tell Little Red Riding Hood as an action movie, one sentence each in turn. {A} starts.',
      outcomes: ['Whoever gets stuck takes {2g}'],
    },
  },
  {
    id: 'sans-la-lettre-e',
    kind: 'defi',
    timer: 20,
    fr: {
      title: 'Sans la lettre E',
      text: '{A}, raconte ton réveil sans utiliser aucun mot qui contient un E.',
      outcomes: [
        'Chaque E : {A} prend {1g}, 3 au maximum',
        'Zéro faute : {A} distribue {3g}',
      ],
    },
    en: {
      title: 'Without the letter A',
      text: '{A}, describe how you woke up today without using any word that contains an A.',
      outcomes: [
        'Each A: {A} takes {1g}, 3 at most',
        'No mistakes: {A} gives out {3g}',
      ],
    },
  },
  {
    id: 'devine-qui',
    kind: 'defi',
    fr: {
      title: 'Devine qui',
      text: '{A}, pense à une personne de la pièce. Le groupe te pose cinq questions, tu réponds par oui ou non.',
      outcomes: [
        'Le groupe trouve : {A} prend {2g}',
        'Le groupe se trompe : {A} distribue {2g}',
      ],
    },
    en: {
      title: 'Guess who',
      text: '{A}, think of someone in the room. The group asks you five questions, you answer yes or no.',
      outcomes: [
        'The group finds out: {A} takes {2g}',
        'The group is wrong: {A} gives out {2g}',
      ],
    },
  },
  {
    id: 'comptine',
    kind: 'defi',
    fr: {
      title: 'Comptine',
      text: "Comptez ensemble jusqu'à 15, un nombre à la fois, sans vous mettre d'accord sur l'ordre. Si deux personnes parlent en même temps, on recommence à 1.",
      outcomes: [
        'Réussi en cinq essais : personne ne prend rien',
        'Raté : tout le monde prend {1g}',
      ],
    },
    en: {
      title: 'Counting together',
      text: 'Count to 15 together, one number at a time, without agreeing on an order. If two people speak at once, start again from 1.',
      outcomes: [
        'Done within five attempts: nobody takes anything',
        'Failed: everyone takes {1g}',
      ],
    },
  },
  {
    id: 'nature-morte',
    kind: 'defi',
    timer: 30,
    fr: {
      title: 'La tour',
      text: "{A}, construis la plus haute tour possible avec ce qu'il y a sur la table, sauf les verres.",
      outcomes: [
        'Elle tient 5 secondes : {A} distribue {2g}',
        'Elle tombe : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The tower',
      text: '{A}, build the tallest tower you can with what is on the table, except the glasses.',
      outcomes: [
        'It stands for 5 seconds: {A} gives out {2g}',
        'It falls: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'le-mime-express',
    kind: 'defi',
    timer: 45,
    fr: {
      title: 'Le mime express',
      text: '{A}, mime trois métiers à la suite, sans parler. Le groupe doit les deviner.',
      outcomes: [
        'Les trois sont trouvés : {A} distribue {3g}',
        'Il en manque : {A} prend {2g}',
      ],
    },
    en: {
      title: 'Speed mime',
      text: '{A}, mime three jobs in a row, without speaking. The group has to guess them.',
      outcomes: [
        'All three are guessed: {A} gives out {3g}',
        'Any is missing: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'hymne',
    kind: 'defi',
    fr: {
      title: 'Hymne',
      text: "{A}, invente l'hymne national du lieu où vous êtes et chante deux lignes.",
      outcomes: [
        'Le groupe se lève : {A} distribue {3g}',
        'Silence : {A} prend {2g}',
      ],
    },
    en: {
      title: 'The anthem',
      text: '{A}, invent the national anthem of the place you are in and sing two lines.',
      outcomes: [
        'The group stands up: {A} gives out {3g}',
        'Silence: {A} takes {2g}',
      ],
    },
  },
  {
    id: 'chaise-musicale',
    kind: 'defi',
    fr: {
      title: 'Chaise musicale',
      text: 'Tout le monde se lève et change de place, le plus vite possible.',
      outcomes: ['Le dernier assis prend {2g}'],
    },
    en: {
      title: 'Musical chairs',
      text: 'Everyone gets up and changes seats, as fast as possible.',
      outcomes: ['The last to sit down takes {2g}'],
    },
  },
  {
    id: 'le-plus-calme',
    kind: 'defi',
    timer: 20,
    fr: {
      title: 'Silence total',
      text: 'Plus un bruit, à partir de maintenant. Les rires comptent.',
      outcomes: [
        'Le premier qui fait du bruit prend {2g}',
        'Silence parfait : personne ne prend rien',
      ],
    },
    en: {
      title: 'Total silence',
      text: 'Not a sound, starting now. Laughing counts.',
      outcomes: [
        'The first to make a noise takes {2g}',
        'Perfect silence: nobody takes anything',
      ],
    },
  },
  {
    id: 'lettre-imposee',
    kind: 'defi',
    action: 'pickOption',
    fr: {
      title: 'Lettre imposée',
      text: 'Tire une lettre. Le premier qui crie un pays commençant par cette lettre gagne.',
      outcomes: ['Le gagnant distribue {2g}'],
      draw: {
        label: 'Tirer une lettre',
        options: [
          'A',
          'B',
          'C',
          'E',
          'G',
          'I',
          'M',
          'N',
          'P',
          'R',
          'S',
          'T',
        ],
      },
    },
    en: {
      title: 'Pick a letter',
      text: 'Draw a letter. The first to shout a country starting with it wins.',
      outcomes: ['The winner gives out {2g}'],
      draw: {
        label: 'Draw a letter',
        options: [
          'A',
          'B',
          'C',
          'E',
          'G',
          'I',
          'M',
          'N',
          'P',
          'R',
          'S',
          'T',
        ],
      },
    },
  },
  {
    id: 'dans-la-peau',
    kind: 'defi',
    action: 'pickOption',
    fr: {
      title: 'Dans la peau',
      text: '{A}, prends le téléphone et tire une émotion sans la montrer. Puis joue un appel pour commander une pizza, avec cette émotion.',
      outcomes: [
        "Le groupe devine l'émotion : {A} distribue {2g}",
        'Le groupe se trompe : {A} prend {2g}',
      ],
      draw: {
        label: 'Tirer une émotion',
        options: [
          'Jalousie',
          'Panique',
          'Extase',
          'Mépris',
          'Nostalgie',
          'Culpabilité',
        ],
      },
    },
    en: {
      title: 'In the mood',
      text: '{A}, take the phone and draw an emotion without showing it. Then act out a call to order a pizza, with that emotion.',
      outcomes: [
        'The group guesses the emotion: {A} gives out {2g}',
        'The group is wrong: {A} takes {2g}',
      ],
      draw: {
        label: 'Draw an emotion',
        options: [
          'Jealousy',
          'Panic',
          'Ecstasy',
          'Contempt',
          'Nostalgia',
          'Guilt',
        ],
      },
    },
  },
  {
    id: 'tirage-du-genre',
    kind: 'defi',
    action: 'pickOption',
    fr: {
      title: 'La soirée en film',
      text: '{A}, prends le téléphone et tire un genre de film sans le montrer. Puis raconte la soirée à la façon de ce genre.',
      outcomes: [
        'Le groupe devine le genre : {A} distribue {2g}',
        'Le groupe se trompe : {A} prend {2g}',
      ],
      draw: {
        label: 'Tirer un genre',
        options: [
          'Western',
          'Horreur',
          'Comédie romantique',
          'Polar',
          'Science-fiction',
          'Péplum',
        ],
      },
    },
    en: {
      title: 'Tonight, the movie',
      text: '{A}, take the phone and draw a movie genre without showing it. Then tell the story of tonight in that style.',
      outcomes: [
        'The group guesses the genre: {A} gives out {2g}',
        'The group is wrong: {A} takes {2g}',
      ],
      draw: {
        label: 'Draw a genre',
        options: [
          'Western',
          'Horror',
          'Romantic comedy',
          'Crime',
          'Science fiction',
          'Gladiator epic',
        ],
      },
    },
  },
  {
    id: 'patate-chaude',
    kind: 'defi',
    action: 'bomb',
    fr: {
      title: 'Patate chaude',
      text: 'Allume la mèche. Chacun dit un film avec un animal, puis passe le téléphone à gauche. Interdit de répéter.',
      outcomes: ['Celui qui tient le téléphone quand il explose prend {2g}'],
    },
    en: {
      title: 'Hot potato',
      text: 'Light the fuse. Each player says a movie with an animal in it, then passes the phone to the left. No repeats.',
      outcomes: ['Whoever holds the phone when it explodes takes {2g}'],
    },
  },
  {
    id: 'compte-a-rebours',
    kind: 'defi',
    action: 'bomb',
    fr: {
      title: 'Compte à rebours',
      text: "Allume la mèche. Chacun dit une chose qu'il a faite hier, puis passe le téléphone à gauche.",
      outcomes: ['Celui qui tient le téléphone quand il explose prend {2g}'],
    },
    en: {
      title: 'Countdown',
      text: 'Light the fuse. Each player says something they did yesterday, then passes the phone to the left.',
      outcomes: ['Whoever holds the phone when it explodes takes {2g}'],
    },
  },
  {
    id: 'info-ou-intox',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Info ou intox',
      text: 'Les pieuvres ont trois cœurs. Votez ensemble : pouce en haut pour vrai, pouce en bas pour faux.',
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: 'Vrai. Deux pour les branchies, un pour le reste du corps.',
    },
    en: {
      title: 'Fact or fake',
      text: 'Octopuses have three hearts. Vote together: thumbs up for true, thumbs down for false.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: 'True. Two for the gills, one for the rest of the body.',
    },
  },
  {
    id: 'culture-douteuse',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Culture douteuse',
      text: "La Grande Muraille se voit à l'œil nu depuis la Lune. Votez ensemble : pouce en haut pour vrai, pouce en bas pour faux.",
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: "Faux. De la Lune, aucune construction humaine n'est visible à l'œil nu.",
    },
    en: {
      title: 'Doubtful trivia',
      text: 'The Great Wall of China can be seen from the Moon with the naked eye. Vote together: thumbs up for true, thumbs down for false.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: 'False. No human construction is visible from the Moon with the naked eye.',
    },
  },
  {
    id: 'question-bonus',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Question bonus',
      text: 'Combien de dents a un adulte, dents de sagesse comprises ? Répondez tous ensemble, au compte de 3.',
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      answer: '32, en comptant les quatre dents de sagesse.',
    },
    en: {
      title: 'Bonus question',
      text: 'How many teeth does an adult have, wisdom teeth included? Answer all together, on the count of 3.',
      outcomes: ['Those who are wrong take {2g}'],
      answer: '32, including the four wisdom teeth.',
    },
  },
  {
    id: 'estimation',
    kind: 'defi',
    action: 'reveal',
    fr: {
      title: 'Estimation',
      text: 'En quelle année la tour Eiffel a-t-elle été inaugurée ? Chacun son tour, annoncez une année.',
      outcomes: [
        'Le plus proche distribue {2g}',
        'Le plus éloigné prend {2g}',
      ],
      answer: "1889, pour l'Exposition universelle.",
    },
    en: {
      title: 'Best guess',
      text: 'In which year was the Eiffel Tower inaugurated? Take turns naming a year.',
      outcomes: [
        'The closest gives out {2g}',
        'The furthest takes {2g}',
      ],
      answer: '1889, for the World Fair.',
    },
  },
]
