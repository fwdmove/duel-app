'use client'

import { motion, AnimatePresence } from 'framer-motion'
import type { Score } from '@/engine/types'

interface TeamScoreboardProps {
  score: Score
  currentRound: number
}

export default function TeamScoreboard({ score, currentRound }: TeamScoreboardProps) {
  return (
    <div className="flex items-center justify-center gap-6 py-2 px-6 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span className="font-orbitron text-xs tracking-widest text-red-team/70 uppercase">Red</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={score.red}
            className="font-orbitron text-2xl font-bold"
            style={{ color: '#FF3030', textShadow: '0 0 12px #FF3030' }}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {score.red}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center">
        <span className="font-rajdhani text-white/30 text-xs">RND</span>
        <span className="font-orbitron text-white/60 text-sm">{currentRound + 1}/7</span>
      </div>

      <div className="flex items-center gap-2">
        <AnimatePresence mode="wait">
          <motion.span
            key={score.blue}
            className="font-orbitron text-2xl font-bold"
            style={{ color: '#1E90FF', textShadow: '0 0 12px #1E90FF' }}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {score.blue}
          </motion.span>
        </AnimatePresence>
        <span className="font-orbitron text-xs tracking-widest text-blue-team/70 uppercase">Blue</span>
      </div>
    </div>
  )
}
