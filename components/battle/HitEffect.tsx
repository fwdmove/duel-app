'use client'

import { motion } from 'framer-motion'

interface HitEffectProps {
  trigger: number
  color: string
  team: 'red' | 'blue'
}

export default function HitEffect({ trigger, color }: HitEffectProps) {
  if (trigger === 0) return null

  return (
    <motion.div
      key={trigger}
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Central flash */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        style={{ background: `radial-gradient(circle, ${color}60 0%, transparent 70%)` }}
        initial={{ scale: 0.5, opacity: 1 }}
        animate={{ scale: 1.4, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />

      {/* Impact rings */}
      {[1, 1.6, 2.2].map((scale, i) => (
        <motion.div
          key={i}
          className="absolute inset-4 rounded-full border-2 pointer-events-none"
          style={{ borderColor: color }}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale, opacity: 0 }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
        />
      ))}

      {/* Spark particles */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const dist = 40 + Math.random() * 20
        return (
          <motion.div
            key={`spark-${i}`}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: color,
              top: '50%',
              left: '50%',
              marginTop: -3,
              marginLeft: -3,
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: 0,
              scale: 0,
            }}
            transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
          />
        )
      })}
    </motion.div>
  )
}
