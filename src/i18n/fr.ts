import { MIN_PLAYERS } from '../game/validatePlayers'

/** The texts of the interface. Those of the cards are in `data/cards`. */
export const fr = {
  home: {
    tagline: 'Un téléphone qui tourne, des cartes sans pitié.',
    audience: 'Entre adultes, à partir de 3 joueurs.',
    resume: 'Reprendre la partie',
    progress: (number: number, names: string) => `Carte ${number}, avec ${names}`,
    newGame: 'Nouvelle partie',
    howToPlay: 'Comment jouer',
  },
  setup: {
    title: 'Qui joue ?',
    intro:
      'Entre les prénoms dans l\'ordre autour de la table, en tournant vers la gauche. Le téléphone suivra cet ordre.',
    start: "C'est parti",
    replaces: (number: number) =>
      `La partie en cours, à la carte ${number}, sera remplacée.`,
  },
  players: {
    name: (position: number) => `Prénom ${position}`,
    add: 'Ajouter un joueur',
    remove: 'Retirer',
    removeName: (name: string) => `Retirer ${name}`,
    save: 'Valider',
    errors: {
      tooFew: `Il faut au moins ${MIN_PLAYERS} joueurs.`,
      duplicate: 'Deux joueurs ont le même prénom.',
    },
  },
  game: {
    phoneTo: 'Téléphone à',
    card: (number: number) => `Carte ${number}`,
    next: 'Suivant',
    previous: 'Retour',
    swap: 'Changer',
    continue: 'Touche pour continuer',
    explosion: 'Boum !',
    explosionText: 'Celui qui tient le téléphone prend {2g}',
    timeUp: 'Stop !',
    timeUpText: 'Le temps est écoulé',
  },
  rule: {
    duration: (cards: number) => `Valable pendant les ${cards} prochaines cartes`,
    remaining: (cards: number) => (cards === 1 ? 'Dernière carte' : `Encore ${cards} cartes`),
    ended: 'Règle terminée',
  },
  actions: {
    pickPlayer: 'Tirer au sort',
    light: 'Allumer la mèche',
    lightAgain: 'Rallumer la mèche',
    lit: 'Tic, tac… passe-le !',
    holdToRead: 'Maintenir pour lire en secret',
    reveal: 'Voir la réponse',
    startTimer: (seconds: number) => `Lancer le chrono : ${seconds} s`,
    restartTimer: (seconds: number) => `Relancer : ${seconds} s`,
    stopTimer: (seconds: number) => `${seconds} s, toucher pour arrêter`,
  },
  dialog: {
    close: 'Fermer',
  },
  options: {
    title: 'Options',
    language: 'Langue',
    festive: 'Mode festif',
    festiveHint: '(distribue des gorgées à tes amis)',
    sound: 'Sons',
    editPlayers: 'Changer les joueurs',
    restart: 'Rejouer avec les mêmes joueurs',
    confirm: 'Toucher encore pour confirmer',
    quit: 'Retour au menu',
    close: 'Reprendre',
    cancel: 'Annuler',
    skip: 'Chacun peut passer une carte, sans se justifier.',
    safety:
      "Chacun peut passer une carte ou jouer sans alcool, en repassant aux points. Personne ne conduit après. Quelqu'un est impossible à réveiller ou respire mal : sur le côté, on reste avec lui et on appelle le 15 ou le 112.",
  },
  guide: {
    steps: [
      'Le prénom en haut de l\'écran dit qui tient le téléphone. Cette personne lit la carte à voix haute.',
      'Jouez la carte, puis appliquez les conséquences écrites en bas.',
      'Glisse la carte vers la gauche ou touche Suivant, puis passe le téléphone.',
    ],
    vocabularyTitle: 'Le vocabulaire',
    vocabulary: [
      { term: 'Prendre', text: 'Tu reçois des points, ou des gorgées en mode festif.' },
      { term: 'Distribuer', text: 'Tu choisis qui prend, une ou plusieurs personnes.' },
      { term: 'Le plus désigné', text: "Celui que le plus de monde pointe. En cas d'égalité, tous les ex æquo." },
      { term: 'Changer', text: 'Une carte ne vous plaît pas ? Remplacez-la, sans pénalité.' },
    ],
    score: 'Notez vos points : à la fin, celui qui en a le moins gagne.',
    kindsTitle: 'Les cartes',
    close: 'Compris',
  },
  kinds: {
    vote: { label: 'Vote', help: "Tout le groupe vote, ou le sort désigne quelqu'un." },
    duel: { label: 'Duel', help: "Deux joueurs s'affrontent." },
    verite: { label: 'Vérité', help: 'Une question gênante, ou une mission secrète.' },
    regle: { label: 'Règle', help: "Elle s'applique pendant plusieurs cartes et reste affichée en bas." },
    defi: { label: 'Défi', help: 'Une épreuve, seul ou tous ensemble.' },
    eau: { label: 'Pause', help: "Toutes les 8 cartes, un geste gentil entre amis, ou un verre d'eau en mode festif." },
  },
}
