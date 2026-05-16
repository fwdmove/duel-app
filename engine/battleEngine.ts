import type { Fighter, CombatFighter, Ability, BattleResult, ExchangeLog, StatKey } from './types'
import { clamp, uniform, weightedRandom } from '@/lib/utils'

function initCombatFighter(fighter: Fighter): CombatFighter {
  return {
    fighter,
    hp: 100,
    statModifiers: {},
    modifierDurations: {},
    poisonStacks: 0,
    shieldActive: false,
    reflectActive: false,
  }
}

function getEffectiveStat(cf: CombatFighter, stat: StatKey): number {
  const base = cf.fighter.stats[stat]
  const mod = cf.statModifiers[stat] ?? 0
  return clamp(base + mod, 5, 150)
}

function selectAbility(cf: CombatFighter): Ability {
  const abilities = cf.fighter.abilities
  const weights = abilities.map(ability => {
    let w = 1.0
    for (const stat of ability.statDrivers) {
      w += getEffectiveStat(cf, stat) / 100
    }
    return w
  })
  return weightedRandom(abilities, weights)
}

function computeRawDamage(
  ability: Ability,
  attacker: CombatFighter,
  defender: CombatFighter,
): number {
  const primaryStat = getEffectiveStat(attacker, ability.statDrivers[0])
  const defStat = getEffectiveStat(defender, 'defense')
  const effectiveDefense = defStat * (1 - ability.defenseBypass)
  const defMultiplier = 1 - effectiveDefense / 200
  const randomMultiplier = uniform(0.75, 1.25)
  const raw = ability.baseDamage * (primaryStat / 100) * defMultiplier * randomMultiplier

  // Draven berserker bonus: scales power with damage taken
  if (attacker.fighter.id === 'draven-kholt' && ability.id === 'blood-surge') {
    const damageTaken = 100 - attacker.hp
    const berserkerBonus = 1 + (damageTaken / 100) * 0.8
    return clamp(raw * berserkerBonus, 2, 50)
  }

  return clamp(raw, 2, 40)
}

function applyEffect(
  ability: Ability,
  attacker: CombatFighter,
  defender: CombatFighter,
  events: string[],
): void {
  const effect = ability.effectModifier
  if (!effect) return

  switch (effect.type) {
    case 'stat-debuff':
      if (effect.targetStat) {
        defender.statModifiers[effect.targetStat] =
          (defender.statModifiers[effect.targetStat] ?? 0) - effect.magnitude
        defender.modifierDurations[effect.targetStat] = effect.duration
        events.push(`${defender.fighter.name}'s ${effect.targetStat} reduced by ${effect.magnitude}`)
      }
      break
    case 'stat-buff':
      if (effect.targetStat) {
        attacker.statModifiers[effect.targetStat] =
          (attacker.statModifiers[effect.targetStat] ?? 0) + effect.magnitude
        attacker.modifierDurations[effect.targetStat] = effect.duration
        events.push(`${attacker.fighter.name}'s ${effect.targetStat} boosted by ${effect.magnitude}`)
      }
      break
    case 'dot':
      defender.poisonStacks += effect.magnitude
      events.push(`${defender.fighter.name} is poisoned (${defender.poisonStacks} stacks)`)
      break
    case 'reflect':
      attacker.reflectActive = true
      events.push(`${attacker.fighter.name} activates reflect`)
      break
    case 'negate':
      defender.shieldActive = true
      events.push(`${defender.fighter.name} raises a shield`)
      break
    case 'temporal':
      attacker.statModifiers.speed = (attacker.statModifiers.speed ?? 0) + effect.magnitude
      attacker.modifierDurations.speed = effect.duration
      events.push(`${attacker.fighter.name} gains temporal advantage`)
      break
  }
}

function applyAbility(
  attacker: CombatFighter,
  defender: CombatFighter,
  ability: Ability,
  events: string[],
): number {
  // Shield check
  if (defender.shieldActive && ability.type !== 'debuff') {
    defender.shieldActive = false
    events.push(`${ability.name} BLOCKED by ${defender.fighter.name}'s shield!`)
    return 0
  }

  // Reflect check
  if (defender.reflectActive) {
    const reflectedDmg = computeRawDamage(ability, attacker, defender) * 0.6
    attacker.hp = Math.max(0, attacker.hp - reflectedDmg)
    defender.reflectActive = false
    events.push(`${ability.name} REFLECTED! ${attacker.fighter.name} takes ${reflectedDmg.toFixed(1)} damage`)
    return 0
  }

  const dmg = computeRawDamage(ability, attacker, defender)
  defender.hp = Math.max(0, defender.hp - dmg)
  events.push(`${attacker.fighter.name} uses ${ability.name} — ${dmg.toFixed(1)} damage`)

  if (ability.selfDamage) {
    attacker.hp = Math.max(0, attacker.hp - ability.selfDamage)
    events.push(`${attacker.fighter.name} takes ${ability.selfDamage} self-damage`)
  }

  applyEffect(ability, attacker, defender, events)
  return dmg
}

function tickModifiers(cf: CombatFighter): void {
  for (const stat of Object.keys(cf.modifierDurations) as StatKey[]) {
    const remaining = (cf.modifierDurations[stat] ?? 0) - 1
    if (remaining <= 0) {
      delete cf.statModifiers[stat]
      delete cf.modifierDurations[stat]
    } else {
      cf.modifierDurations[stat] = remaining
    }
  }
}

export function runBattle(redFighter: Fighter, blueFighter: Fighter): BattleResult {
  const red = initCombatFighter(redFighter)
  const blue = initCombatFighter(blueFighter)

  // Nyxara temporal advantage
  if (redFighter.id === 'nyxara') {
    red.statModifiers.speed = (red.statModifiers.speed ?? 0) + 10
  }
  if (blueFighter.id === 'nyxara') {
    blue.statModifiers.speed = (blue.statModifiers.speed ?? 0) + 10
  }

  const exchanges: ExchangeLog[] = []
  const MAX_EXCHANGES = 12

  while (red.hp > 0 && blue.hp > 0 && exchanges.length < MAX_EXCHANGES) {
    const events: string[] = []

    // Initiative
    const redInit = getEffectiveStat(red, 'speed') * uniform(0.75, 1.25)
    const blueInit = getEffectiveStat(blue, 'speed') * uniform(0.75, 1.25)

    const redAbility = selectAbility(red)
    const blueAbility = selectAbility(blue)

    let redDmg = 0
    let blueDmg = 0

    if (redInit >= blueInit) {
      redDmg = applyAbility(red, blue, redAbility, events)
      if (blue.hp > 0) {
        blueDmg = applyAbility(blue, red, blueAbility, events)
      }
    } else {
      blueDmg = applyAbility(blue, red, blueAbility, events)
      if (red.hp > 0) {
        redDmg = applyAbility(red, blue, redAbility, events)
      }
    }

    // Poison ticks
    if (red.poisonStacks > 0) {
      const poisonDmg = red.poisonStacks * 8
      red.hp = Math.max(0, red.hp - poisonDmg)
      events.push(`${red.fighter.name} takes ${poisonDmg} poison damage`)
    }
    if (blue.poisonStacks > 0) {
      const poisonDmg = blue.poisonStacks * 8
      blue.hp = Math.max(0, blue.hp - poisonDmg)
      events.push(`${blue.fighter.name} takes ${poisonDmg} poison damage`)
    }

    tickModifiers(red)
    tickModifiers(blue)

    exchanges.push({
      exchangeNum: exchanges.length + 1,
      redAbility,
      blueAbility,
      redDamageDealt: redDmg,
      blueDamageDealt: blueDmg,
      redHpAfter: Math.max(0, red.hp),
      blueHpAfter: Math.max(0, blue.hp),
      events,
    })
  }

  let winner: 'red' | 'blue'
  if (red.hp <= 0 && blue.hp <= 0) {
    // Simultaneous KO — the one who had more HP at the last exchange wins
    const lastExchange = exchanges[exchanges.length - 1]
    winner = lastExchange.redHpAfter >= lastExchange.blueHpAfter ? 'red' : 'blue'
  } else if (red.hp <= 0) {
    winner = 'blue'
  } else {
    winner = 'red'
  }

  return {
    winner,
    exchanges,
    finalHp: { red: Math.max(0, red.hp), blue: Math.max(0, blue.hp) },
    totalExchanges: exchanges.length,
  }
}
