export type TeamColor = 'red' | 'blue'

export type AbilityType = 'power' | 'speed' | 'defense' | 'special' | 'debuff'

export type EffectType = 'stat-debuff' | 'stat-buff' | 'reflect' | 'dot' | 'negate' | 'temporal'

export type StatKey = 'power' | 'speed' | 'defense' | 'intelligence' | 'special'

export type VisualEffectType =
  | 'column-burst'
  | 'beam'
  | 'radial-burst'
  | 'particle-spray'
  | 'screen-flash'
  | 'dimensional'
  | 'clone'
  | 'drain-tendril'
  | 'shockwave'
  | 'crystal-shatter'
  | 'sonic-wave'
  | 'vine-extend'

export interface AbilityEffect {
  type: EffectType
  targetStat?: StatKey
  magnitude: number
  duration: number
}

export interface Ability {
  id: string
  name: string
  description: string
  visualEffect: VisualEffectType
  visualColor: string
  type: AbilityType
  statDrivers: StatKey[]
  baseDamage: number
  defenseBypass: number
  selfDamage?: number
  effectModifier?: AbilityEffect
}

export interface PortraitAccentLayer {
  type: 'svg-lines' | 'pattern-overlay' | 'geometric'
  color: string
  opacity: number
  animation: 'none' | 'flicker' | 'pulse' | 'rotate' | 'drift'
}

export interface PortraitMotif {
  type: 'aura-ring' | 'orbiting-orbs' | 'floating-shards' | 'halo' | 'void-sphere' | 'wave-rings' | 'sigil-orbit' | 'particle-field' | 'gravity-rings' | 'lightning-halo' | 'gear-rings' | 'snowflake-halo' | 'vine-field' | 'prismatic-halo'
  color: string
  secondaryColor?: string
  animation: 'continuous-rotate' | 'pulse' | 'drift' | 'spin-vary' | 'reverse-spin' | 'radiate'
}

export interface PortraitConfig {
  backgroundGradient: string
  backgroundAnimation: 'pulse' | 'rotate' | 'shimmer' | 'static'
  silhouetteClipPath: string
  silhouetteColor: string
  silhouetteGradient?: string
  silhouetteGlow: string
  accentLayers: PortraitAccentLayer[]
  motif: PortraitMotif
  nameColor: string
  nameGlowColor: string
}

export interface Fighter {
  id: string
  name: string
  epithet: string
  photoUrl?: string
  team: TeamColor
  backstory: string
  personality: string
  combatStyle: string
  stats: Record<StatKey, number>
  abilities: Ability[]
  portraitConfig: PortraitConfig
}

export interface CombatFighter {
  fighter: Fighter
  hp: number
  statModifiers: Partial<Record<StatKey, number>>
  modifierDurations: Partial<Record<StatKey, number>>
  poisonStacks: number
  shieldActive: boolean
  reflectActive: boolean
}

export interface ExchangeLog {
  exchangeNum: number
  redAbility: Ability
  blueAbility: Ability
  redDamageDealt: number
  blueDamageDealt: number
  redHpAfter: number
  blueHpAfter: number
  events: string[]
}

export interface BattleResult {
  winner: TeamColor
  exchanges: ExchangeLog[]
  finalHp: { red: number; blue: number }
  totalExchanges: number
}

export interface Matchup {
  red: Fighter
  blue: Fighter
  result: TeamColor | null
  battleResult: BattleResult | null
}

export interface Score {
  red: number
  blue: number
}

export interface RoundResult {
  round: number
  winner: TeamColor
  redFighter: Fighter
  blueFighter: Fighter
}

export interface TournamentState {
  matchups: Matchup[]
  currentRound: number
  score: Score
  results: RoundResult[]
  isComplete: boolean
}
