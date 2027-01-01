import type { CardDefinition, CardText } from '../../types/card'
import type { Language } from '../../types/language'

/** In the festive mode, a break is the time to drink water. */
const snack: Record<Language, CardText> = {
  fr: {
    title: 'Trêve',
    text: "Un grand verre d'eau pour tout le monde, et on grignote quelque chose.",
    outcomes: ["Le dernier à finir servira l'eau à la prochaine trêve"],
  },
  en: {
    title: 'Truce',
    text: 'A big glass of water for everyone, and have a snack.',
    outcomes: ['The last to finish serves the water at the next truce'],
  },
}

const checkUp: Record<Language, CardText> = {
  fr: {
    title: 'Trêve',
    text: "Verre d'eau général. Chacun vérifie que son voisin de gauche va bien.",
    outcomes: ['Fatigue ou tête qui tourne : on repasse aux points dans les options'],
  },
  en: {
    title: 'Truce',
    text: 'Water for everyone. Check that the person on your left is doing fine.',
    outcomes: ['Tired or dizzy: switch back to points in the options'],
  },
}

const freshAir: Record<Language, CardText> = {
  fr: {
    title: 'Trêve',
    text: "De l'eau, de l'air, du pain. Trinquez, et chacun remercie quelqu'un pour un moment de l'année passée.",
    outcomes: ['{no sips} sur cette carte'],
  },
  en: {
    title: 'Truce',
    text: 'Water, fresh air, some bread. Cheers, and everyone thanks someone for a moment from the past year.',
    outcomes: ['{no sips} on this card'],
  },
}

export const BREAKS: CardDefinition[] = [
  {
    id: 'treve',
    kind: 'eau',
    fr: {
      title: 'Compliments',
      text: "Chacun son tour, dis à ton voisin de gauche une qualité qu'on oublie de lui dire.",
      outcomes: ['Interdit de répondre autre chose que merci'],
    },
    en: {
      title: 'Compliments',
      text: 'One by one, tell the person on your left about a quality people forget to mention.',
      outcomes: ['The only answer allowed is thank you'],
    },
    festive: snack,
  },
  {
    id: 'treve-2',
    kind: 'eau',
    fr: {
      title: 'Petit service',
      text: 'Chacun rend un petit service à son voisin de droite : lui apporter à grignoter, brancher son téléphone, lui laisser la meilleure place…',
      outcomes: ['La partie reprend quand tout le monde a été chouchouté'],
    },
    en: {
      title: 'Small favor',
      text: 'Everyone does a small favor for the person on their right: bring them a snack, plug in their phone, give them the best seat…',
      outcomes: ['The game goes on once everyone has been looked after'],
    },
    festive: checkUp,
  },
  {
    id: 'treve-3',
    kind: 'eau',
    fr: {
      title: 'Merci',
      text: "Chacun remercie quelqu'un autour de la table pour un moment de l'année passée.",
      outcomes: ['{no sips} sur cette carte'],
    },
    en: {
      title: 'Thank you',
      text: 'Everyone thanks someone at the table for a moment from the past year.',
      outcomes: ['{no sips} on this card'],
    },
    festive: freshAir,
  },
  {
    id: 'ovation',
    kind: 'eau',
    fr: {
      title: 'Ovation',
      text: 'Tout le monde se lève et applaudit {A} pendant dix secondes, comme après un concert.',
      outcomes: ["{A} salue, puis dit pourquoi {B} mérite aussi des applaudissements"],
    },
    en: {
      title: 'Ovation',
      text: 'Everyone stands up and claps for {A} for ten seconds, like after a concert.',
      outcomes: ['{A} takes a bow, then says why {B} deserves some applause too'],
    },
    festive: snack,
  },
  {
    id: 'absent',
    kind: 'eau',
    fr: {
      title: "L'absent",
      text: "Choisissez ensemble un ami qui n'est pas là ce soir, et envoyez-lui un message vocal gentil.",
      outcomes: ['Chacun dit au moins un mot dans le message'],
    },
    en: {
      title: 'The missing friend',
      text: 'Together, pick a friend who is not here tonight and send them a kind voice message.',
      outcomes: ['Everyone says at least one word in the message'],
    },
    festive: checkUp,
  },
  {
    id: 'photo-de-groupe',
    kind: 'eau',
    fr: {
      title: 'Photo de groupe',
      text: 'Une photo tous ensemble. {A} choisit la pose, et chacun met son voisin en valeur.',
      outcomes: ["{A} l'envoie à ceux qui la veulent"],
    },
    en: {
      title: 'Group photo',
      text: 'One photo all together. {A} picks the pose, and everyone makes their neighbor look good.',
      outcomes: ['{A} sends it to whoever wants it'],
    },
    festive: freshAir,
  },
]
