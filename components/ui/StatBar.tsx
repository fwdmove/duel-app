'use client'

import { motion } from 'framer-motion'

interface StatBarProps {
  label: string
  value: number
  color: string
  animated?: boolean
}

export default function StatBar({ label, value, color, animated = true }: StatBarProps) {
  return (
    <div className="flex items-center gap-2 w-full">
      <span
        className="font-rajdhani text-xs uppercase tracking-widest w-8 shrink-0"
        style={{ color: `${color}99` }}
      >
        {label}
      </span>
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={animated ? { width: 0 } : { width: `${value}%` }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        />
      </div>
      <span className="font-rajdhani text-xs w-6 text-right shrink-0" style={{ color: `${color}BB` }}>
        {value}
      </span>
    </div>
  )
}
