'use client'

import { motion } from 'framer-motion'

interface HealthBarProps {
  current: number
  max?: number
  team: 'red' | 'blue'
  label: string
}

export default function HealthBar({ current, max = 100, team, label }: HealthBarProps) {
  const pct = Math.max(0, (current / max) * 100)
  const color =
    pct > 40
      ? team === 'red'
        ? '#FF3030'
        : '#1E90FF'
      : pct > 20
        ? '#FFB020'
        : '#FF2020'

  return (
    <div className="w-full space-y-1">
      <div className="flex justify-between items-center">
        <span className="font-rajdhani text-xs uppercase tracking-widest text-white/50">{label}</span>
        <span
          className="font-orbitron text-sm font-bold"
          style={{ color, textShadow: `0 0 8px ${color}` }}
        >
          {Math.ceil(current)}
        </span>
      </div>
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full relative"
          style={{ backgroundColor: color }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-1"
            style={{ background: `${color}FF`, filter: 'blur(2px)' }}
          />
        </motion.div>
      </div>
    </div>
  )
}
