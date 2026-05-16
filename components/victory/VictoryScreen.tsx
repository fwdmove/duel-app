'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Fighter, Score, RoundResult } from '@/engine/types'
import FighterPortrait from '@/components/roster/FighterPortrait'
import GlowText from '@/components/ui/GlowText'
import TrophyAnimation from './TrophyAnimation'

interface VictoryScreenProps {
  winner: 'red' | 'blue' | 'draw'
  score: Score
  results: RoundResult[]
  teams: { red: Fighter[]; blue: Fighter[] }
  onPlayAgain: () => void
}

const CONFETTI_COLORS = [
  '#FF3030', '#FF6060', '#FFB020', '#FFFF40',
  '#1E90FF', '#60C0FF', '#40FF80', '#FF40FF',
]

export default function VictoryScreen({ winner, score, results, teams, onPlayAgain }: VictoryScreenProps) {
  const [phase, setPhase] = useState<'bg' | 'name' | 'parade' | 'scoreboard'>('bg')

  const winColor = winner === 'red' ? '#FF3030' : winner === 'blue' ? '#1E90FF' : '#FFD700'
  const winGlow = winner === 'red' ? '#FF6060' : winner === 'blue' ? '#60C0FF' : '#FFE060'
  const winTeam = winner !== 'draw' ? teams[winner] : teams.red
  const winnerLabel = winner === 'draw' ? 'IT\'S A DRAW' : `TEAM ${winner.toUpperCase()} WINS`

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('name'), 800),
      setTimeout(() => setPhase('parade'), 1600),
      setTimeout(() => setPhase('scoreboard'), 2800),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col"
      style={{ background: '#000000' }}
    >
      {/* Background radial expansion */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${winColor}25 0%, transparent 70%)`,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 10, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

      {/* Sustained confetti */}
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-sm pointer-events-none"
          style={{
            width: 6 + (i % 4) * 3,
            height: 10 + (i % 3) * 4,
            backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            left: `${(i * 2.5) % 100}%`,
            top: -20,
            opacity: 0.8,
          }}
          animate={{
            y: ['0vh', '105vh'],
            rotate: [0, 360 * (i % 2 === 0 ? 1 : -1)],
            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 15)],
          }}
          transition={{
            duration: 2 + (i % 4) * 0.5,
            repeat: Infinity,
            delay: (i * 0.1) % 2,
            ease: 'linear',
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-6 px-6">
        {/* Trophy */}
        <AnimatePresence>
          {phase !== 'bg' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <TrophyAnimation color={winColor} secondaryColor={winGlow} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Winner name */}
        <AnimatePresence>
          {(phase === 'name' || phase === 'parade' || phase === 'scoreboard') && (
            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <GlowText
                text={winnerLabel}
                color={winColor}
                glowColor={winGlow}
                size="4xl"
                pulse
                as="h1"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fighter parade */}
        <AnimatePresence>
          {(phase === 'parade' || phase === 'scoreboard') && (
            <motion.div
              className="flex flex-wrap justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {winTeam.map((fighter, i) => (
                <motion.div
                  key={fighter.id}
                  className="flex flex-col items-center gap-1"
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.12, duration: 0.4, ease: 'easeOut' }}
                >
                  <div
                    style={{
                      borderRadius: 8,
                      boxShadow: `0 0 20px 6px ${winColor}40`,
                    }}
                  >
                    <FighterPortrait config={fighter.portraitConfig} photoUrl={fighter.photoUrl} size="sm" animated />
                  </div>
                  <p
                    className="font-cinzel text-xs text-center"
                    style={{ color: winColor }}
                  >
                    {fighter.name.split(' ')[0]}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Score breakdown */}
        <AnimatePresence>
          {phase === 'scoreboard' && (
            <motion.div
              className="w-full max-w-lg"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {/* Final score */}
              <div className="flex justify-center gap-8 mb-4">
                <div className="text-center">
                  <p className="font-rajdhani text-xs text-red-team/60 uppercase tracking-wider">Team Red</p>
                  <p className="font-orbitron text-4xl font-black" style={{ color: '#FF3030', textShadow: '0 0 20px #FF3030' }}>
                    {score.red}
                  </p>
                </div>
                <div className="flex items-center">
                  <span className="font-orbitron text-2xl text-white/30">—</span>
                </div>
                <div className="text-center">
                  <p className="font-rajdhani text-xs text-blue-team/60 uppercase tracking-wider">Team Blue</p>
                  <p className="font-orbitron text-4xl font-black" style={{ color: '#1E90FF', textShadow: '0 0 20px #1E90FF' }}>
                    {score.blue}
                  </p>
                </div>
              </div>

              {/* Round results */}
              <div className="space-y-1.5">
                {results.map((r, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 px-3 py-1.5 rounded"
                    style={{
                      background: r.winner === 'red' ? 'rgba(255,48,48,0.08)' : 'rgba(30,144,255,0.08)',
                      border: `1px solid ${r.winner === 'red' ? 'rgba(255,48,48,0.2)' : 'rgba(30,144,255,0.2)'}`,
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                  >
                    <span className="font-rajdhani text-xs text-white/30 w-16 shrink-0">
                      Round {r.round + 1}
                    </span>
                    <span
                      className="font-cinzel text-xs"
                      style={{ color: r.winner === 'red' ? '#FF3030' : '#1E90FF' }}
                    >
                      {r.redFighter.name}
                    </span>
                    <span className="font-rajdhani text-xs text-white/20 flex-1 text-center">vs</span>
                    <span
                      className="font-cinzel text-xs"
                      style={{ color: r.winner === 'blue' ? '#1E90FF' : '#FF3030' }}
                    >
                      {r.blueFighter.name}
                    </span>
                    <span
                      className="font-orbitron text-xs w-16 text-right shrink-0"
                      style={{ color: r.winner === 'red' ? '#FF3030' : '#1E90FF' }}
                    >
                      {r.winner.toUpperCase()} ✓
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Play again */}
        <AnimatePresence>
          {phase === 'scoreboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <motion.button
                onClick={onPlayAgain}
                className="px-10 py-3 font-orbitron text-sm tracking-widest uppercase mt-4"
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
                Play Again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
