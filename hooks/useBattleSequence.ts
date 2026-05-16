'use client'

import { useState, useEffect, useRef } from 'react'
import type { BattleResult, Ability } from '@/engine/types'

export type BattlePhase =
  | 'idle'
  | 'red-attack'
  | 'blue-attack'
  | 'exchange-end'
  | 'ko'
  | 'complete'

export interface BattleSequenceState {
  phase: BattlePhase
  redHp: number
  blueHp: number
  activeRedAbility: Ability | null
  activeBlueAbility: Ability | null
  redHitTrigger: number
  blueHitTrigger: number
  exchangeIndex: number
  isComplete: boolean
  currentEvents: string[]
}

const EXCHANGE_DURATION = 3200
const RED_ATTACK_AT = 0
const BLUE_ATTACK_AT = 1600

export function useBattleSequence(battleResult: BattleResult | null): BattleSequenceState {
  const [state, setState] = useState<BattleSequenceState>({
    phase: 'idle',
    redHp: 100,
    blueHp: 100,
    activeRedAbility: null,
    activeBlueAbility: null,
    redHitTrigger: 0,
    blueHitTrigger: 0,
    exchangeIndex: -1,
    isComplete: false,
    currentEvents: [],
  })

  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    if (!battleResult) return

    // Clear any existing timeouts
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []

    setState({
      phase: 'idle',
      redHp: 100,
      blueHp: 100,
      activeRedAbility: null,
      activeBlueAbility: null,
      redHitTrigger: 0,
      blueHitTrigger: 0,
      exchangeIndex: -1,
      isComplete: false,
      currentEvents: [],
    })

    const scheduleExchange = (exchangeIdx: number, delay: number) => {
      const exchange = battleResult.exchanges[exchangeIdx]
      if (!exchange) return

      // Red attacks
      const t1 = setTimeout(() => {
        setState(prev => ({
          ...prev,
          phase: 'red-attack',
          exchangeIndex: exchangeIdx,
          activeRedAbility: exchange.redAbility,
          activeBlueAbility: null,
          currentEvents: exchange.events.slice(0, 2),
        }))
      }, delay + RED_ATTACK_AT)

      // Red hit lands on blue
      const t2 = setTimeout(() => {
        setState(prev => ({
          ...prev,
          blueHp: exchange.blueHpAfter,
          blueHitTrigger: prev.blueHitTrigger + 1,
        }))
      }, delay + RED_ATTACK_AT + 800)

      // Blue attacks
      const t3 = setTimeout(() => {
        setState(prev => ({
          ...prev,
          phase: 'blue-attack',
          activeBlueAbility: exchange.blueAbility,
          activeRedAbility: null,
          currentEvents: exchange.events.slice(2),
        }))
      }, delay + BLUE_ATTACK_AT)

      // Blue hit lands on red
      const t4 = setTimeout(() => {
        setState(prev => ({
          ...prev,
          redHp: exchange.redHpAfter,
          redHitTrigger: prev.redHitTrigger + 1,
        }))
      }, delay + BLUE_ATTACK_AT + 800)

      // Exchange end
      const t5 = setTimeout(() => {
        setState(prev => ({ ...prev, phase: 'exchange-end', activeRedAbility: null, activeBlueAbility: null }))
      }, delay + EXCHANGE_DURATION - 200)

      timeoutsRef.current.push(t1, t2, t3, t4, t5)
    }

    battleResult.exchanges.forEach((_, idx) => {
      scheduleExchange(idx, idx * EXCHANGE_DURATION + 600)
    })

    // Final KO + complete
    const totalDuration = battleResult.exchanges.length * EXCHANGE_DURATION + 600
    const tKo = setTimeout(() => {
      setState(prev => ({ ...prev, phase: 'ko' }))
    }, totalDuration)

    const tComplete = setTimeout(() => {
      setState(prev => ({
        ...prev,
        phase: 'complete',
        isComplete: true,
        redHp: battleResult.finalHp.red,
        blueHp: battleResult.finalHp.blue,
      }))
    }, totalDuration + 1400)

    timeoutsRef.current.push(tKo, tComplete)

    return () => {
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
    }
  }, [battleResult])

  return state
}
