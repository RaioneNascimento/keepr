import { lightColors } from '@/assets/styles/colors'

export type RarityType =
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'epic'
  | 'legendary'

export const RARITY_LABELS: Record<RarityType, string> = {
  common: 'Comum',
  uncommon: 'Incomum',
  rare: 'Raro',
  epic: 'Épico',
  legendary: 'Lendário',
}

const g = lightColors.gradientRarity

export const rarityGradients: Record<RarityType, [string, string]> = {
  common: [g.commom[100], g.commom[200]],
  uncommon: [g.uncommon[100], g.uncommon[200]],
  rare: [g.rare[100], g.rare[200]],
  epic: [g.epic[100], g.epic[200]],
  legendary: [g.legendary[100], g.legendary[200]],
}

/** Ordem de exibição na landing (mais raro → mais comum). */
export const RARITY_DISPLAY_ORDER: RarityType[] = [
  'legendary',
  'epic',
  'rare',
  'uncommon',
  'common',
]
