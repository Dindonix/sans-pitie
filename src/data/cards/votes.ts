import type { CardDefinition } from '../../types/card'

export const VOTES: CardDefinition[] = [
  {
    id: 'le-naufrage',
    kind: 'vote',
    fr: {
      title: 'Le naufragé',
      text: "Le canot est plein, quelqu'un doit rester sur l'île déserte. Au compte de 3, pointez la personne que vous abandonnez.",
      outcomes: [
        'Le plus désigné prend {3g}',
        'Il choisit qui reste avec lui : son compagnon prend {1g}',
      ],
    },
    en: {
      title: 'Shipwrecked',
      text: 'The lifeboat is full, someone has to stay on the desert island. On the count of 3, point at the person you leave behind.',
      outcomes: [
        'The most pointed at takes {3g}',
        'They choose who stays with them: that companion takes {1g}',
      ],
    },
  },
  {
    id: 'le-futur',
    kind: 'vote',
    fr: {
      title: 'Le futur',
      text: "Au compte de 3, pointez la personne qui fera la plus grosse connerie de l'année.",
      outcomes: [
        'Le plus désigné prend {2g}',
        'Le groupe prédit laquelle',
      ],
    },
    en: {
      title: 'The future',
      text: 'On the count of 3, point at the person who will do the dumbest thing this year.',
      outcomes: [
        'The most pointed at takes {2g}',
        'The group predicts what it will be',
      ],
    },
  },
  {
    id: 'le-patron',
    kind: 'vote',
    fr: {
      title: 'Le patron',
      text: 'Au compte de 3, pointez la pire personne à avoir comme chef.',
      outcomes: [
        'Le plus désigné prend {2g}',
        "Il vire quelqu'un : le viré prend {2g}",
      ],
    },
    en: {
      title: 'The boss',
      text: 'On the count of 3, point at the worst person to have as a boss.',
      outcomes: [
        'The most pointed at takes {2g}',
        'They fire someone: that person takes {2g}',
      ],
    },
  },
  {
    id: 'le-mytho',
    kind: 'vote',
    fr: {
      title: 'Le mytho',
      text: 'Au compte de 3, pointez la personne qui exagère le plus ses histoires.',
      outcomes: [
        'Le plus désigné prend {3g}',
        "Il se défend en une phrase : s'il fait rire tout le monde, il prend {1g} de moins",
      ],
    },
    en: {
      title: 'The storyteller',
      text: 'On the count of 3, point at the person who exaggerates their stories the most.',
      outcomes: [
        'The most pointed at takes {3g}',
        'They defend themselves in one sentence: if everyone laughs, they take {1g} less',
      ],
    },
  },
  {
    id: 'tele-realite',
    kind: 'vote',
    fr: {
      title: 'Télé-réalité',
      text: "Au compte de 3, pointez la personne qui se ferait éliminer la première d'une télé-réalité.",
      outcomes: [
        'Le plus désigné prend {2g}',
        "Il fait son discours d'adieu face caméra",
      ],
    },
    en: {
      title: 'Reality TV',
      text: 'On the count of 3, point at the person who would be voted off a reality show first.',
      outcomes: [
        'The most pointed at takes {2g}',
        'They give their farewell speech to the camera',
      ],
    },
  },
  {
    id: 'balle-perdue',
    kind: 'vote',
    action: 'pickPlayer',
    fr: {
      title: 'Balle perdue',
      text: "Le sort désigne quelqu'un, qui a le choix : répondre à une question du groupe, ou imiter son voisin de gauche.",
      outcomes: ['La personne désignée refuse les deux : elle prend {2g}'],
    },
    en: {
      title: 'Stray bullet',
      text: 'Luck picks someone, who has a choice: answer a question from the group, or imitate the person on their left.',
      outcomes: ['The chosen person refuses both: they take {2g}'],
    },
  },
  {
    id: 'le-dj',
    kind: 'vote',
    action: 'pickPlayer',
    fr: {
      title: 'Le DJ',
      text: "Le sort désigne quelqu'un, qui devient DJ et choisit la prochaine chanson. Le groupe juge après 20 secondes.",
      outcomes: [
        'Le groupe aime : le DJ distribue {2g}',
        'Le groupe hue : le DJ prend {2g} et change de chanson',
      ],
    },
    en: {
      title: 'The DJ',
      text: 'Luck picks someone, who becomes the DJ and chooses the next song. The group judges after 20 seconds.',
      outcomes: [
        'The group likes it: the DJ gives out {2g}',
        'The group boos: the DJ takes {2g} and changes the song',
      ],
    },
  },
  {
    id: 'minute-tendresse',
    kind: 'vote',
    action: 'pickPlayer',
    fr: {
      title: 'Minute tendresse',
      text: "Le sort désigne quelqu'un. Chacun son tour, faites-lui un compliment en un seul mot.",
      outcomes: ['Celui qui répète un mot déjà dit prend {2g}'],
    },
    en: {
      title: 'A little tenderness',
      text: 'Luck picks someone. Take turns giving them a one-word compliment.',
      outcomes: ['Whoever repeats a word takes {2g}'],
    },
  },
  {
    id: 'le-porte-parole',
    kind: 'vote',
    action: 'pickPlayer',
    fr: {
      title: 'Le porte-parole',
      text: "Le sort désigne quelqu'un, qui résume la soirée en une phrase, comme au journal télévisé.",
      outcomes: [
        'Le groupe applaudit : le présentateur distribue {3g}',
        'Silence gênant : il prend {2g}',
      ],
    },
    en: {
      title: 'The newsreader',
      text: 'Luck picks someone, who sums up the night in one sentence, as if on the evening news.',
      outcomes: [
        'The group applauds: the newsreader gives out {3g}',
        'Awkward silence: they take {2g}',
      ],
    },
  },
  {
    id: 'apocalypse',
    kind: 'vote',
    fr: {
      title: 'Apocalypse',
      text: 'Les zombies sont à la porte. Au compte de 3, pointez la personne qui doit organiser la survie du groupe.',
      outcomes: [
        'Le plus désigné distribue {3g}',
        "Ceux que personne n'a pointés prennent {2g}",
      ],
    },
    en: {
      title: 'Apocalypse',
      text: "Zombies are at the door. On the count of 3, point at the person who should organise the group's survival.",
      outcomes: [
        'The most pointed at gives out {3g}',
        'Those nobody pointed at take {2g}',
      ],
    },
  },
  {
    id: 'le-casse',
    kind: 'vote',
    fr: {
      title: 'Le casse',
      text: 'Vous braquez une banque. Au compte de 3, pointez la personne qui vous ferait arrêter.',
      outcomes: [
        'Le plus désigné prend {2g}',
        'Il raconte comment ça a mal tourné',
      ],
    },
    en: {
      title: 'The heist',
      text: 'You are robbing a bank. On the count of 3, point at the person who would get you all arrested.',
      outcomes: [
        'The most pointed at takes {2g}',
        'They explain how it went wrong',
      ],
    },
  },
  {
    id: 'tu-preferes',
    kind: 'vote',
    fr: {
      title: 'Tu préfères',
      text: "Parler en chantant pendant un an, ou ne marcher qu'en moonwalk ? Au compte de 3, levez la main si vous choisissez le chant.",
      outcomes: ['Ceux de la minorité prennent {2g} et font une démonstration'],
    },
    en: {
      title: 'Would you rather',
      text: 'Sing everything you say for a year, or only walk in moonwalk? On the count of 3, raise your hand if you choose singing.',
      outcomes: ['Those in the minority take {2g} and give a demonstration'],
    },
  },
  {
    id: 'le-colocataire',
    kind: 'vote',
    fr: {
      title: 'Le colocataire',
      text: 'Au compte de 3, pointez la personne qui laisserait un mot passif-agressif sur le frigo.',
      outcomes: [
        'Le plus désigné prend {2g}',
        'Il improvise ce mot à voix haute',
      ],
    },
    en: {
      title: 'The flatmate',
      text: 'On the count of 3, point at the person who would leave a passive-aggressive note on the fridge.',
      outcomes: [
        'The most pointed at takes {2g}',
        'They improvise that note out loud',
      ],
    },
  },
  {
    id: 'ministere',
    kind: 'vote',
    fr: {
      title: 'Ministère',
      text: 'Vous formez un gouvernement. Au compte de 3, pointez votre ministre des Mauvaises Idées.',
      outcomes: [
        'Le plus désigné distribue {2g}',
        'Il annonce sa première loi',
      ],
    },
    en: {
      title: 'The government',
      text: 'You are forming a government. On the count of 3, point at your Minister of Bad Ideas.',
      outcomes: [
        'The most pointed at gives out {2g}',
        'They announce their first law',
      ],
    },
  },
  {
    id: 'la-secte',
    kind: 'vote',
    fr: {
      title: 'La secte',
      text: 'Au compte de 3, pointez la personne qui pourrait fonder une secte sans faire exprès.',
      outcomes: [
        'Le plus désigné distribue {2g}',
        'Il révèle son premier commandement',
      ],
    },
    en: {
      title: 'The cult',
      text: 'On the count of 3, point at the person who could start a cult by accident.',
      outcomes: [
        'The most pointed at gives out {2g}',
        'They reveal their first commandment',
      ],
    },
  },
  {
    id: 'perdu-en-foret',
    kind: 'vote',
    fr: {
      title: 'Perdu en forêt',
      text: 'Vous êtes perdus en forêt. Au compte de 3, pointez la personne qui mangerait les provisions en cachette dès la première nuit.',
      outcomes: ['Le plus désigné prend {2g}'],
    },
    en: {
      title: 'Lost in the woods',
      text: 'You are lost in the woods. On the count of 3, point at the person who would secretly eat the food on the first night.',
      outcomes: ['The most pointed at takes {2g}'],
    },
  },
  {
    id: 'milliardaire',
    kind: 'vote',
    fr: {
      title: 'Milliardaire',
      text: 'Au compte de 3, pointez la personne qui deviendrait insupportable en gagnant au loto.',
      outcomes: [
        'Le plus désigné prend {2g}',
        'Il offre un cadeau imaginaire à chacun',
      ],
    },
    en: {
      title: 'Millionaire',
      text: 'On the count of 3, point at the person who would become unbearable after winning the lottery.',
      outcomes: [
        'The most pointed at takes {2g}',
        'They give everyone an imaginary present',
      ],
    },
  },
  {
    id: 'groupe-whatsapp',
    kind: 'vote',
    fr: {
      title: 'Groupe WhatsApp',
      text: 'Au compte de 3, pointez la personne qui lit tous les messages et ne répond jamais.',
      outcomes: [
        'Le plus désigné prend {2g}',
        'Il doit enfin répondre : le groupe lui pose une question',
      ],
    },
    en: {
      title: 'Group chat',
      text: 'On the count of 3, point at the person who reads every message and never replies.',
      outcomes: [
        'The most pointed at takes {2g}',
        'They finally have to reply: the group asks them a question',
      ],
    },
  },
  {
    id: 'le-fantome',
    kind: 'vote',
    fr: {
      title: 'Le fantôme',
      text: 'Au compte de 3, pointez la personne qui reviendrait vous hanter pour un détail ridicule.',
      outcomes: [
        'Le plus désigné avoue pour quel détail',
        "S'il refuse, il prend {2g}",
      ],
    },
    en: {
      title: 'The ghost',
      text: 'On the count of 3, point at the person who would come back to haunt you over some silly detail.',
      outcomes: [
        'The most pointed at confesses which detail',
        'If they refuse, they take {2g}',
      ],
    },
  },
  {
    id: 'mariage',
    kind: 'vote',
    fr: {
      title: 'Mariage',
      text: 'Au compte de 3, pointez la personne dont le discours de mariage serait le plus gênant.',
      outcomes: [
        'Le plus désigné improvise un discours de 10 secondes',
        "S'il refuse, il prend {2g}",
      ],
    },
    en: {
      title: 'The wedding',
      text: 'On the count of 3, point at the person whose wedding speech would be the most embarrassing.',
      outcomes: [
        'The most pointed at improvises a 10-second speech',
        'If they refuse, they take {2g}',
      ],
    },
  },
  {
    id: 'ligne-13',
    kind: 'vote',
    fr: {
      title: 'Dans le train',
      text: 'Au compte de 3, pointez la personne qui parle le plus fort au téléphone dans les transports.',
      outcomes: [
        "Le plus désigné chuchote jusqu'à la prochaine carte",
        "S'il oublie, il prend {2g}",
      ],
    },
    en: {
      title: 'On the train',
      text: 'On the count of 3, point at the person who talks the loudest on the phone on public transport.',
      outcomes: [
        'The most pointed at whispers until the next card',
        'If they forget, they take {2g}',
      ],
    },
  },
  {
    id: 'panne-d-ascenseur',
    kind: 'vote',
    fr: {
      title: "Panne d'ascenseur",
      text: 'Vous êtes bloqués six heures dans un ascenseur. Au compte de 3, pointez la personne avec qui vous voudriez être.',
      outcomes: [
        'Le plus désigné distribue {3g}',
        "Ceux que personne n'a pointés prennent {2g}",
      ],
    },
    en: {
      title: 'Stuck in the lift',
      text: 'You are stuck in a lift for six hours. On the count of 3, point at the person you would like to be with.',
      outcomes: [
        'The most pointed at gives out {3g}',
        'Those nobody pointed at take {2g}',
      ],
    },
  },
  {
    id: 'les-extremes',
    kind: 'vote',
    fr: {
      title: 'Raclette en été',
      text: 'La raclette en plein été : au compte de 3, levez la main si vous êtes pour.',
      outcomes: [
        'La minorité défend son choix en une phrase',
        "Le groupe n'est pas convaincu : ceux de la minorité prennent {2g}",
      ],
    },
    en: {
      title: 'Pineapple on pizza',
      text: 'Pineapple on pizza: on the count of 3, raise your hand if you are for it.',
      outcomes: [
        'The minority defends its choice in one sentence',
        'The group is not convinced: those in the minority take {2g}',
      ],
    },
  },
  {
    id: 'choix-impossible',
    kind: 'vote',
    fr: {
      title: 'Choix impossible',
      text: 'Ne plus jamais manger de fromage, ou ne plus jamais manger de pain ? Au compte de 3, levez la main si vous renoncez au fromage.',
      outcomes: ['Ceux de la minorité distribuent {1g} chacun'],
    },
    en: {
      title: 'Impossible choice',
      text: 'Never eat cheese again, or never eat bread again? On the count of 3, raise your hand if you give up cheese.',
      outcomes: ['Those in the minority each give out {1g}'],
    },
  },
  {
    id: 'superpouvoir',
    kind: 'vote',
    fr: {
      title: 'Superpouvoir',
      text: 'Voler à 5 km/h, ou être invisible seulement quand personne ne regarde ? Au compte de 3, levez la main si vous préférez voler.',
      outcomes: ['Ceux de la minorité prennent {2g}'],
    },
    en: {
      title: 'Superpower',
      text: 'Fly at 5 km/h, or be invisible only when nobody is looking? On the count of 3, raise your hand if you would rather fly.',
      outcomes: ['Those in the minority take {2g}'],
    },
  },
  {
    id: 'fuite-en-avant',
    kind: 'vote',
    fr: {
      title: 'Le réveil',
      text: "Combien d'alarmes te faut-il le matin ? Au compte de 3, chacun montre de 0 à 5 doigts.",
      outcomes: [
        'Celui qui en montre le plus prend {2g}',
        'Celui qui en montre le moins distribue {2g}',
      ],
    },
    en: {
      title: 'The alarm clock',
      text: 'How many alarms do you need in the morning? On the count of 3, everyone shows 0 to 5 fingers.',
      outcomes: [
        'Whoever shows the most takes {2g}',
        'Whoever shows the fewest gives out {2g}',
      ],
    },
  },
  {
    id: 'la-boussole',
    kind: 'vote',
    fr: {
      title: 'La boussole',
      text: "Fermez tous les yeux et pointez le nord du doigt. Ouvrez les yeux, puis vérifiez avec la boussole d'un téléphone.",
      outcomes: ['Celui qui est le plus loin du nord prend {2g}'],
    },
    en: {
      title: 'The compass',
      text: 'Everyone closes their eyes and points north. Open your eyes, then check with the compass on a phone.',
      outcomes: ['Whoever is furthest from north takes {2g}'],
    },
  },
  {
    id: 'pile-ou-face',
    kind: 'vote',
    action: 'pickOption',
    fr: {
      title: 'Pile ou face',
      text: 'Chacun annonce pile ou face, puis {A} touche le bouton pour lancer la pièce.',
      outcomes: ['Ceux qui se trompent prennent {2g}'],
      draw: {
        label: 'Lancer la pièce',
        options: [
          'Pile',
          'Face',
        ],
      },
    },
    en: {
      title: 'Heads or tails',
      text: 'Everyone calls heads or tails, then {A} presses the button to flip the coin.',
      outcomes: ['Those who are wrong take {2g}'],
      draw: {
        label: 'Flip the coin',
        options: [
          'Heads',
          'Tails',
        ],
      },
    },
  },
  {
    id: 'le-de-qui-decide',
    kind: 'vote',
    action: 'pickOption',
    fr: {
      title: 'Le dé qui décide',
      text: 'Chacun choisit un chiffre de 1 à 6, puis on lance le dé. Plusieurs joueurs peuvent choisir le même.',
      outcomes: ['Ceux qui ont le bon chiffre distribuent {3g}'],
      draw: {
        label: 'Lancer le dé',
        options: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6',
        ],
      },
    },
    en: {
      title: 'The deciding die',
      text: 'Everyone picks a number from 1 to 6, then roll the die. Several players can pick the same one.',
      outcomes: ['Those with the right number give out {3g}'],
      draw: {
        label: 'Roll the die',
        options: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6',
        ],
      },
    },
  },
  {
    id: 'le-remplacant',
    kind: 'vote',
    action: 'pickPlayer',
    fr: {
      title: 'Le remplaçant',
      text: "Le sort désigne quelqu'un. Le groupe pose une question à son voisin de droite, mais c'est la personne désignée qui répond à sa place.",
      outcomes: [
        'Le voisin valide la réponse : la personne désignée distribue {2g}',
        'Il ne valide pas : elle prend {2g}',
      ],
    },
    en: {
      title: 'The stand-in',
      text: 'Luck picks someone. The group asks a question to the person on their right, but the chosen person answers instead.',
      outcomes: [
        'The neighbour approves the answer: the chosen person gives out {2g}',
        'They do not approve: the chosen person takes {2g}',
      ],
    },
  },
  {
    id: 'joker-d-or',
    kind: 'vote',
    action: 'pickPlayer',
    fr: {
      title: "Joker d'or",
      text: "Le sort désigne quelqu'un, qui gagne un joker : plus tard dans la partie, il pourra refuser une carte sans rien prendre.",
      outcomes: [
        "Le joker ne sert qu'une seule fois",
        'En attendant, son propriétaire distribue {2g}',
      ],
    },
    en: {
      title: 'Golden joker',
      text: 'Luck picks someone, who wins a joker: later in the game, they can refuse a card without taking anything.',
      outcomes: [
        'The joker only works once',
        'In the meantime, its owner gives out {2g}',
      ],
    },
  },
]
