'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import type { Matchup, Score } from '@/engine/types'
import FighterPortrait from '@/components/roster/FighterPortrait'
import GlowText from '@/components/ui/GlowText'
import TeamScoreboard from '@/components/ui/TeamScoreboard'

interface PreBattleScreenProps {
  matchup: Matchup
  roundNumber: number
  score: Score
  onAnimationComplete: () => void
}

export default function PreBattleScreen({
  matchup,
  roundNumber,
  score,
  onAnimationComplete,
}: PreBattleScreenProps) {
  useEffect(() => {
    const t = setTimeout(onAnimationComplete, 3200)
    return () => clearTimeout(t)
  }, [onAnimationComplete])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(90deg, #1A0000 0%, #000000 50%, #000A1A 100%)' }}
    >
      {/* Background flash at VS reveal */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 0.4, delay: 1.2 }}
        style={{ background: 'radial-gradient(ellipse at center, white 0%, transparent 70%)' }}
      />

      {/* Round indicator */}
      <motion.div
        className="absolute top-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-rajdhani text-white/40 text-sm tracking-[0.5em] uppercase text-center">
          Round {roundNumber + 1} of 7
        </p>
      </motion.div>

      {/* Scoreboard */}
      <motion.div
        className="absolute top-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <TeamScoreboard score={score} currentRound={roundNumber} />
      </motion.div>

      {/* Fighters row */}
      <div className="flex items-center gap-16 mt-8">
        {/* Red fighter */}
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ x: -150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <FighterPortrait config={matchup.red.portraitConfig} photoUrl={matchup.red.photoUrl} size="lg" animated />
          <div className="text-center">
            <GlowText text={matchup.red.name} color="#FF3030" glowColor="#FF6060" size="xl" as="p" />
            <p className="font-rajdhani text-xs text-red-team/60 tracking-wider uppercase mt-1">
              {matchup.red.epithet}
            </p>
          </div>
        </motion.div>

        {/* VS */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.4, 1] }}
          transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
        >
          <span
            className="font-orbitron text-6xl font-black"
            style={{
              background: 'linear-gradient(90deg, #FF3030, #FFFFFF, #1E90FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.5))',
            }}
          >
            VS
          </span>
        </motion.div>

        {/* Blue fighter */}
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <FighterPortrait config={matchup.blue.portraitConfig} photoUrl={matchup.blue.photoUrl} size="lg" animated />
          <div className="text-center">
            <GlowText text={matchup.blue.name} color="#1E90FF" glowColor="#60C0FF" size="xl" as="p" />
            <p className="font-rajdhani text-xs text-blue-team/60 tracking-wider uppercase mt-1">
              {matchup.blue.epithet}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Fighter styles */}
      <motion.div
        className="flex gap-32 mt-8"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="font-rajdhani text-xs text-white/30 max-w-48 text-right">
          {matchup.red.combatStyle}
        </p>
        <p className="font-rajdhani text-xs text-white/30 max-w-48 text-left">
          {matchup.blue.combatStyle}
        </p>
      </motion.div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-px"
        style={{
          left: '50%',
          background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.1), transparent)',
        }}
      />
    </div>
  )
}
