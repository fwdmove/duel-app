'use client'

import { motion } from 'framer-motion'
import type { Fighter, Score, BattleResult } from '@/engine/types'
import FighterPortrait from '@/components/roster/FighterPortrait'
import GlowText from '@/components/ui/GlowText'
import TeamScoreboard from '@/components/ui/TeamScoreboard'

interface RoundResultScreenProps {
  winner: 'red' | 'blue'
  winnerFighter: Fighter
  loserFighter: Fighter
  roundNumber: number
  score: Score
  battleResult: BattleResult
  isLastRound: boolean
  onNext: () => void
}

export default function RoundResultScreen({
  winner,
  winnerFighter,
  loserFighter,
  roundNumber,
  score,
  battleResult,
  isLastRound,
  onNext,
}: RoundResultScreenProps) {
  const winColor = winner === 'red' ? '#FF3030' : '#1E90FF'
  const winGlow = winner === 'red' ? '#FF6060' : '#60C0FF'

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at center, ${winColor}15 0%, #000000 70%)`,
      }}
    >
      {/* Winner announcement */}
      <motion.div
        className="text-center mb-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-rajdhani text-white/40 text-sm tracking-[0.5em] uppercase mb-2">
          Round {roundNumber + 1} — Winner
        </p>
        <GlowText
          text={`TEAM ${winner.toUpperCase()} WINS`}
          color={winColor}
          glowColor={winGlow}
          size="3xl"
          pulse
          as="h2"
        />
      </motion.div>

      {/* Winner portrait large */}
      <motion.div
        className="flex flex-col items-center gap-4 mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div
          style={{
            boxShadow: `0 0 60px 20px ${winColor}40`,
            borderRadius: 12,
          }}
        >
          <FighterPortrait config={winnerFighter.portraitConfig} photoUrl={winnerFighter.photoUrl} size="lg" animated />
        </div>
        <GlowText text={winnerFighter.name} color={winColor} glowColor={winGlow} size="2xl" as="p" />
        <p className="font-rajdhani text-xs text-white/40 uppercase tracking-wider">
          {winnerFighter.epithet}
        </p>
      </motion.div>

      {/* Score */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <TeamScoreboard score={score} currentRound={roundNumber} />
      </motion.div>

      {/* Battle summary */}
      <motion.div
        className="w-full max-w-md px-6 mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex justify-between text-center gap-4">
          <div className="flex-1 p-3 rounded bg-white/5 border border-white/10">
            <p className="font-rajdhani text-xs text-white/40 uppercase">Exchanges</p>
            <p className="font-orbitron text-xl text-white/70">{battleResult.totalExchanges}</p>
          </div>
          <div className="flex-1 p-3 rounded bg-red-dark border border-red-team/20">
            <p className="font-rajdhani text-xs text-red-team/60 uppercase">Red HP</p>
            <p className="font-orbitron text-xl" style={{ color: '#FF3030' }}>
              {Math.ceil(battleResult.finalHp.red)}
            </p>
          </div>
          <div className="flex-1 p-3 rounded bg-blue-dark border border-blue-team/20">
            <p className="font-rajdhani text-xs text-blue-team/60 uppercase">Blue HP</p>
            <p className="font-orbitron text-xl" style={{ color: '#1E90FF' }}>
              {Math.ceil(battleResult.finalHp.blue)}
            </p>
          </div>
        </div>

        {/* Last few events */}
        <div className="mt-3 space-y-1">
          {battleResult.exchanges
            .slice(-2)
            .flatMap(e => e.events)
            .slice(-3)
            .map((evt, i) => (
              <p key={i} className="font-rajdhani text-xs text-white/30 text-center">
                {evt}
              </p>
            ))}
        </div>
      </motion.div>

      {/* Next button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <motion.button
          onClick={onNext}
          className="px-10 py-3 font-orbitron text-sm tracking-widest uppercase"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: `linear-gradient(90deg, ${winColor}20, ${winColor}40, ${winColor}20)`,
            border: `1px solid ${winColor}60`,
            color: winColor,
            textShadow: `0 0 10px ${winColor}`,
            boxShadow: `0 0 20px ${winColor}30`,
          }}
        >
          {isLastRound ? 'See Final Results' : 'Next Round →'}
        </motion.button>
      </motion.div>
    </div>
  )
}
