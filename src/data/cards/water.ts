import type { CardDefinition } from '../../types/card'

export const WATER: CardDefinition[] = [
  {
    id: 'treve',
    kind: 'eau',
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
  },
  {
    id: 'treve-2',
    kind: 'eau',
    fr: {
      title: 'Trêve',
      text: "Verre d'eau général. Chacun vérifie que son voisin de gauche va bien.",
      outcomes: ['Fatigue ou tête qui tourne : on continue sans alcool'],
    },
    en: {
      title: 'Truce',
      text: 'Water for everyone. Check that the person on your left is doing fine.',
      outcomes: ['Tired or dizzy: carry on without alcohol'],
    },
  },
  {
    id: 'treve-3',
    kind: 'eau',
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
  },
]
