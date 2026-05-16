'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Matchup, Score, BattleResult } from '@/engine/types'
import { runBattle } from '@/engine/battleEngine'
import { useBattleSequence } from '@/hooks/useBattleSequence'
import FighterBattleCard from './FighterBattleCard'
import AbilityDisplay from './AbilityDisplay'
import AbilityVisualEffect from './AbilityVisualEffect'
import TeamScoreboard from '@/components/ui/TeamScoreboard'

interface BattleScreenProps {
  matchup: Matchup
  roundNumber: number
  score: Score
  onRoundComplete: (winner: 'red' | 'blue', battleResult: BattleResult) => void
}

export default function BattleScreen({
  matchup,
  roundNumber,
  score,
  onRoundComplete,
}: BattleScreenProps) {
  const battleResultRef = useRef<BattleResult | null>(null)

  if (!battleResultRef.current) {
    battleResultRef.current = runBattle(matchup.red, matchup.blue)
  }

  const battleResult = battleResultRef.current
  const seq = useBattleSequence(battleResult)

  const redIsAttacking = seq.phase === 'red-attack'
  const blueIsAttacking = seq.phase === 'blue-attack'
  const redIsKO = seq.phase === 'ko' || seq.phase === 'complete' ? battleResult.winner === 'blue' : false
  const blueIsKO = seq.phase === 'ko' || seq.phase === 'complete' ? battleResult.winner === 'red' : false

  useEffect(() => {
    if (seq.isComplete) {
      const t = setTimeout(() => {
        onRoundComplete(battleResult.winner, battleResult)
      }, 800)
      return () => clearTimeout(t)
    }
  }, [seq.isComplete, battleResult, onRoundComplete])

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden arena-flicker"
      style={{
        background:
          battleResult.winner === 'red'
            ? 'radial-gradient(ellipse at center, #150000 0%, #000000 70%)'
            : 'radial-gradient(ellipse at center, #000715 0%, #000000 70%)',
      }}
    >
      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)',
        }}
      />

      {/* Scoreboard */}
      <div className="flex justify-center pt-6 pb-4 relative z-20">
        <TeamScoreboard score={score} currentRound={roundNumber} />
      </div>

      {/* Round label */}
      <div className="text-center mb-2">
        <p className="font-rajdhani text-white/25 text-xs tracking-[0.6em] uppercase">
          Round {roundNumber + 1}
        </p>
      </div>

      {/* Arena — fighters + effects */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="relative w-full max-w-4xl">
          {/* Ability display overlays */}
          <AbilityDisplay ability={seq.activeRedAbility} team="red" visible={redIsAttacking} />
          <AbilityDisplay ability={seq.activeBlueAbility} team="blue" visible={blueIsAttacking} />

          {/* Visual effects layer */}
          <div className="absolute inset-0 pointer-events-none">
            {redIsAttacking && seq.activeRedAbility && (
              <AbilityVisualEffect
                ability={seq.activeRedAbility}
                origin="red"
                trigger={seq.exchangeIndex}
              />
            )}
            {blueIsAttacking && seq.activeBlueAbility && (
              <AbilityVisualEffect
                ability={seq.activeBlueAbility}
                origin="blue"
                trigger={seq.exchangeIndex}
              />
            )}
          </div>

          {/* Fighter cards */}
          <div className="flex justify-between items-center gap-8">
            <FighterBattleCard
              fighter={matchup.red}
              hp={seq.redHp}
              isAttacking={redIsAttacking}
              hitTrigger={seq.redHitTrigger}
              isKO={redIsKO}
              side="red"
            />

            {/* Center divider */}
            <div className="flex flex-col items-center gap-2 min-w-[60px]">
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
              <span className="font-orbitron text-xs text-white/20">VS</span>
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            </div>

            <FighterBattleCard
              fighter={matchup.blue}
              hp={seq.blueHp}
              isAttacking={blueIsAttacking}
              hitTrigger={seq.blueHitTrigger}
              isKO={blueIsKO}
              side="blue"
            />
          </div>
        </div>
      </div>

      {/* Exchange events log */}
      <div className="text-center pb-6 px-4 min-h-16 relative z-10">
        <AnimatePresence mode="wait">
          {seq.currentEvents.length > 0 && (
            <motion.div
              key={seq.exchangeIndex + seq.phase}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {seq.currentEvents.slice(0, 2).map((evt, i) => (
                <p key={i} className="font-rajdhani text-sm text-white/40">
                  {evt}
                </p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* KO announcement */}
      <AnimatePresence>
        {(seq.phase === 'ko' || seq.phase === 'complete') && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.4, 1] }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <span
                className="font-orbitron text-8xl font-black tracking-widest"
                style={{
                  color: battleResult.winner === 'red' ? '#FF3030' : '#1E90FF',
                  textShadow: `0 0 40px ${battleResult.winner === 'red' ? '#FF3030' : '#1E90FF'}, 0 0 80px ${battleResult.winner === 'red' ? '#FF3030' : '#1E90FF'}`,
                }}
              >
                K.O.
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
