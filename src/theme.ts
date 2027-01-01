import type { CardKind } from './types/card'

export const colors = {
  ink: '#0e0a12',
  text: '#f6f1ea',
  muted: '#b9afbf',
  placeholder: '#8d8296',
  surface: '#1e1826',
  raised: '#2b2333',
  border: '#463a52',
  accent: '#ff5038',
  error: '#ff9a8a',
  backdrop: 'rgba(0, 0, 0, 0.8)',
}

export const kindColors: Record<CardKind, string> = {
  vote: '#ff5038',
  duel: '#ffd60a',
  verite: '#ff7ac8',
  regle: '#1fe3a2',
  defi: '#b794ff',
  eau: '#55b9ff',
}

export const fonts = {
  display: 'Anton_400Regular',
  body: 'Archivo_400Regular',
  bold: 'Archivo_600SemiBold',
}

export const MAX_WIDTH = 560
