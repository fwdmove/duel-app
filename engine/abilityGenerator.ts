import type { Ability, AbilityType, VisualEffectType, StatKey, AbilityEffect } from './types'

interface AbilityInput {
  name: string
  description: string
}

type VisualRule = [RegExp, VisualEffectType, string]

const VISUAL_RULES: VisualRule[] = [
  [/fire|lava|heat|flame|magma|burn|ember|scorch|forge|ignite|inferno|blaze/, 'column-burst', '#FF4500'],
  [/ice|freeze|cold|frost|cryo|blizzard|glacial|tundra|arctic|chill/, 'crystal-shatter', '#80C0FF'],
  [/lightning|shock|thunder|volt|electric|arc|zap|surge|bolt|plasma/, 'beam', '#1E90FF'],
  [/shadow|void|dark|dimensional|phase|abyss|twilight|phantom|rift|umbra/, 'dimensional', '#9400D3'],
  [/poison|toxin|venom|parasite|plague|spore|blight|rot|acid|venom/, 'drain-tendril', '#40FF80'],
  [/drain|leech|absorb|siphon|steal|extract|harvest/, 'drain-tendril', '#8040FF'],
  [/vine|plant|nature|root|thorn|leaf|flower|organic|tendril|sprout/, 'vine-extend', '#60FF40'],
  [/clone|copy|mirror|duplicate|illusion|reflection|echo|split|double/, 'clone', '#C8C8FF'],
  [/sound|scream|sonic|frequency|resonance|vibration|shout|howl/, 'sonic-wave', '#00DFFF'],
  [/beam|ray|laser|lance|photon|light|radiant|solar|prism|flash/, 'beam', '#FFD700'],
  [/shield|barrier|protect|guard|block|wall|fortress|armor|ward|shell/, 'radial-burst', '#FFFFFF'],
  [/wind|air|gust|hurricane|tornado|cyclone|whirlwind|atmosphere/, 'shockwave', '#80C8FF'],
  [/gravity|seismic|earth|quake|tectonic|stomp|crush|slam|impact/, 'shockwave', '#FF8C40'],
  [/particle|spray|scatter|shrapnel|fragment|chip|shard|pellet/, 'particle-spray', '#FF8080'],
  [/pulse|aura|emanate|ring|ripple|wave|radial/, 'radial-burst', '#8080FF'],
  [/blast|explosion|bomb|detonate|burst|erupt|overload/, 'column-burst', '#FF6000'],
  [/crystal|gem|prism|refract|prismatic/, 'crystal-shatter', '#80C0FF'],
]

const POWER_WORDS: [RegExp, string][] = [
  [/lightning|thunder|storm|bolt/, 'Storm'],
  [/fire|flame|magma|lava|ember/, 'Inferno'],
  [/ice|frost|cryo|freeze|blizzard/, 'Frost'],
  [/void|shadow|dark|abyss/, 'Void'],
  [/shield|barrier|guard|fortress/, 'Barrier'],
  [/blast|explosion|erupt|detonate/, 'Blast'],
  [/drain|leech|siphon/, 'Drain'],
  [/poison|toxin|venom|plague/, 'Venom'],
  [/sound|sonic|scream|frequency/, 'Resonance'],
  [/gravity|seismic|quake|stomp/, 'Shatter'],
  [/beam|ray|laser|lance|light/, 'Lance'],
  [/vine|root|plant|thorn/, 'Thorn'],
  [/clone|echo|mirror|illusion/, 'Echo'],
  [/crystal|gem|prism|refract/, 'Prism'],
  [/time|temporal|rewind|phase/, 'Temporal'],
  [/wind|gust|hurricane|cyclone/, 'Gale'],
  [/electric|volt|arc|zap/, 'Volt'],
  [/phantom|shadow|vanish/, 'Phantom'],
  [/crush|slam|smash|pound/, 'Crush'],
  [/pulse|wave|ripple|ring/, 'Pulse'],
]

function inferVisualEffect(desc: string): [VisualEffectType, string] {
  const lower = desc.toLowerCase()
  for (const [pattern, effect, color] of VISUAL_RULES) {
    if (pattern.test(lower)) return [effect, color]
  }
  return ['screen-flash', '#FFFFFF']
}

function inferType(desc: string): AbilityType {
  const lower = desc.toLowerCase()
  if (/shield|barrier|protect|guard|block|ward|armor|reflect|negate|fortress|shell/.test(lower)) return 'defense'
  if (/slow|weaken|drain|debuff|reduce|lower|decrease|poison|freeze|stun|silence|blind|corrupt|deplete/.test(lower)) return 'debuff'
  if (/dash|teleport|blink|vanish|phase|step|rush|leap|sprint|dodge|evade/.test(lower)) return 'speed'
  if (/massive|devastating|ultimate|maximum|overload|slam|crush|smash|blast|destroy|obliterate|annihilate/.test(lower)) return 'power'
  return 'special'
}

function inferBaseDamage(desc: string, type: AbilityType): number {
  const lower = desc.toLowerCase()
  let base = 55
  if (/ultimate|devastating|maximum|overwhelming|catastrophic|annihilate/.test(lower)) base += 25
  else if (/massive|powerful|heavy|tremendous|enormous/.test(lower)) base += 15
  else if (/strong|intense|concentrated|focused/.test(lower)) base += 8
  if (type === 'defense') base -= 25
  else if (type === 'debuff') base -= 15
  return Math.max(30, Math.min(90, base))
}

function inferDefenseBypass(desc: string): number {
  const lower = desc.toLowerCase()
  let bypass = 0.05
  if (/pierce|bypass|phase|ignore|through|penetrate|absolute/.test(lower)) bypass += 0.2
  if (/void|shadow|dimensional|unstoppable/.test(lower)) bypass += 0.1
  return Math.min(bypass, 0.45)
}

function inferStatDrivers(desc: string, type: AbilityType): StatKey[] {
  const lower = desc.toLowerCase()
  const drivers: StatKey[] = []
  if (/slam|crush|blast|hit|strike|punch|hammer|destroy|smash|heavy/.test(lower)) drivers.push('power')
  if (/speed|dash|fast|swift|quick|rush|blink|leap|vanish|agile/.test(lower)) drivers.push('speed')
  if (/shield|guard|defend|block|protect|armor|fortress/.test(lower)) drivers.push('defense')
  if (/predict|analyze|calculate|study|identify|frequency|formula|read/.test(lower)) drivers.push('intelligence')
  if (/special|magic|energy|arcane|sigil|rune|crystal|prism|void|temporal|mystic/.test(lower)) drivers.push('special')

  if (drivers.length === 0) {
    const defaults: Record<AbilityType, StatKey> = {
      power: 'power', speed: 'speed', defense: 'defense', debuff: 'intelligence', special: 'special',
    }
    drivers.push(defaults[type])
  }
  return Array.from(new Set(drivers)).slice(0, 2)
}

function inferEffect(desc: string, type: AbilityType): AbilityEffect | undefined {
  const lower = desc.toLowerCase()
  if (type === 'defense') {
    if (/reflect|mirror|return|bounce/.test(lower)) return { type: 'reflect', magnitude: 0.5, duration: 1 }
    if (/block|negate|silence|absorb|nullify/.test(lower)) return { type: 'negate', magnitude: 0, duration: 1 }
    return { type: 'stat-buff', targetStat: 'defense', magnitude: 20, duration: 2 }
  }
  if (type === 'debuff') {
    if (/poison|toxin|venom|dot|over time/.test(lower)) return { type: 'dot', magnitude: 1, duration: 3 }
    if (/slow|sluggish|hinder|drag|freeze/.test(lower)) return { type: 'stat-debuff', targetStat: 'speed', magnitude: 15, duration: 2 }
    if (/weaken|sap|drain power|diminish/.test(lower)) return { type: 'stat-debuff', targetStat: 'power', magnitude: 12, duration: 2 }
    return { type: 'stat-debuff', targetStat: 'special', magnitude: 12, duration: 2 }
  }
  return undefined
}

function generateName(input: string, desc: string): string {
  const name = input.trim()
  if (name) return name

  const lower = desc.toLowerCase()
  let word1 = 'Power'
  let word2 = 'Strike'

  for (const [pattern, label] of POWER_WORDS) {
    if (pattern.test(lower)) { word1 = label; break }
  }

  const actionWords: [RegExp, string][] = [
    [/erupt|explosion|blast|detonate/, 'Eruption'],
    [/strike|hit|attack|punch|slam/, 'Strike'],
    [/surge|rush|burst|wave/, 'Surge'],
    [/lance|beam|ray|pierce|laser/, 'Lance'],
    [/crush|smash|shatter|break/, 'Crush'],
    [/nova|burst|bloom|blossom/, 'Nova'],
    [/storm|tempest|gale|hurricane/, 'Storm'],
    [/pulse|ring|ripple|wave/, 'Pulse'],
    [/step|dash|vanish|blink/, 'Step'],
    [/shield|barrier|wall|guard/, 'Wall'],
  ]
  for (const [pattern, label] of actionWords) {
    if (pattern.test(lower)) { word2 = label; break }
  }

  return `${word1} ${word2}`
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function generateAbilities(inputs: AbilityInput[]): Ability[] {
  return inputs
    .filter(inp => inp.description.trim() !== '')
    .slice(0, 4)
    .map(inp => {
      const desc = inp.description
      const [visualEffect, visualColor] = inferVisualEffect(desc)
      const type = inferType(desc)
      const baseDamage = inferBaseDamage(desc, type)
      const defenseBypass = inferDefenseBypass(desc)
      const statDrivers = inferStatDrivers(desc, type)
      const effectModifier = inferEffect(desc, type)
      const name = generateName(inp.name, desc)

      return {
        id: makeId(),
        name,
        description: desc,
        visualEffect,
        visualColor,
        type,
        statDrivers,
        baseDamage,
        defenseBypass,
        effectModifier,
      } satisfies Ability
    })
}
