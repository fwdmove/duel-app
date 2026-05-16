'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { Ability } from '@/engine/types'

interface AbilityDisplayProps {
  ability: Ability | null
  team: 'red' | 'blue'
  visible: boolean
}

const teamColors = {
  red: '#FF3030',
  blue: '#1E90FF',
}

export default function AbilityDisplay({ ability, team, visible }: AbilityDisplayProps) {
  const color = teamColors[team]

  return (
    <AnimatePresence>
      {visible && ability && (
        <motion.div
          className="absolute inset-x-0 z-20 flex justify-center"
          style={{ top: '8%' }}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <div
            className="px-6 py-2 rounded-sm text-center"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}18, transparent)`,
              borderTop: `1px solid ${color}60`,
              borderBottom: `1px solid ${color}60`,
              backdropFilter: 'blur(4px)',
            }}
          >
            <p
              className="font-orbitron text-base tracking-widest uppercase"
              style={{ color, textShadow: `0 0 12px ${color}` }}
            >
              {ability.name}
            </p>
            <p className="font-rajdhani text-xs text-white/50 mt-0.5 max-w-xs">
              {ability.description.slice(0, 60)}
              {ability.description.length > 60 ? '…' : ''}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
