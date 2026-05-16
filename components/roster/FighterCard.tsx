'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Fighter } from '@/engine/types'
import FighterPortrait from './FighterPortrait'
import StatBar from '@/components/ui/StatBar'

interface FighterCardProps {
  fighter: Fighter
  index: number
  compact?: boolean
  onSelect?: (fighter: Fighter) => void
}

const teamColors = {
  red: { primary: '#FF3030', glow: '#FF6060', border: 'rgba(255,48,48,0.4)', bg: 'rgba(26,0,0,0.8)' },
  blue: { primary: '#1E90FF', glow: '#60C0FF', border: 'rgba(30,144,255,0.4)', bg: 'rgba(0,10,26,0.8)' },
}

export default function FighterCard({ fighter, index, compact = false, onSelect }: FighterCardProps) {
  const [hovered, setHovered] = useState(false)
  const colors = teamColors[fighter.team]

  // Show top 2 stats in compact mode, 3 otherwise
  const topStats = Object.entries(fighter.stats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, compact ? 2 : 3)
    .map(([key]) => key as keyof typeof fighter.stats)

  const statLabels: Record<string, string> = {
    power: 'PWR',
    speed: 'SPD',
    defense: 'DEF',
    intelligence: 'INT',
    special: 'SPC',
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ scale: 1.04, y: -4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onSelect?.(fighter)}
      className="cursor-pointer relative rounded-lg overflow-hidden"
      style={{
        background: colors.bg,
        boxShadow: hovered
          ? `0 0 0 1px ${colors.border}, 0 0 30px ${colors.primary}40, inset 0 0 30px ${colors.primary}08`
          : `0 0 0 1px ${colors.border}80, inset 0 0 20px ${colors.primary}05`,
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Portrait */}
      <div className={`flex justify-center ${compact ? 'pt-2 pb-1' : 'pt-4 pb-2'}`}>
        <FighterPortrait config={fighter.portraitConfig} photoUrl={fighter.photoUrl} size={compact ? 'xs' : 'sm'} animated={hovered} />
      </div>

      {/* Name */}
      <div className={compact ? 'px-1.5 pb-0.5' : 'px-3 pb-1'}>
        <p
          className={`font-cinzel font-bold leading-tight text-center ${compact ? 'text-xs' : 'text-sm'}`}
          style={{
            color: colors.primary,
            textShadow: hovered ? `0 0 12px ${colors.glow}` : 'none',
            transition: 'text-shadow 0.3s ease',
          }}
        >
          {fighter.name}
        </p>
        {!compact && (
          <p
            className="font-rajdhani text-xs text-center uppercase tracking-wider mt-0.5"
            style={{ color: `${colors.primary}80` }}
          >
            {fighter.epithet}
          </p>
        )}
      </div>

      {/* Stats */}
      <div className={`${compact ? 'px-1.5 pb-2' : 'px-3 pb-3'} space-y-0.5`}>
        {topStats.map(stat => (
          <StatBar
            key={stat}
            label={statLabels[stat]}
            value={fighter.stats[stat]}
            color={colors.primary}
            animated={hovered}
          />
        ))}
      </div>

      {/* Team indicator strip */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)` }}
      />
    </motion.div>
  )
}
