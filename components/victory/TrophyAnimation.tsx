'use client'

import { motion } from 'framer-motion'

interface TrophyAnimationProps {
  color: string
  secondaryColor: string
}

export default function TrophyAnimation({ color, secondaryColor }: TrophyAnimationProps) {
  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      {/* Orbiting particles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const delay = (i / 12) * 2
        const angle = (i / 12) * 360
        const radius = 54
        return (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              backgroundColor: i % 2 === 0 ? color : secondaryColor,
              top: '50%',
              left: '50%',
              marginTop: -4,
              marginLeft: -4,
            }}
            animate={{
              rotate: [angle, angle + 360],
              x: [
                Math.cos((angle * Math.PI) / 180) * radius,
                Math.cos(((angle + 360) * Math.PI) / 180) * radius,
              ],
              y: [
                Math.sin((angle * Math.PI) / 180) * radius,
                Math.sin(((angle + 360) * Math.PI) / 180) * radius,
              ],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay,
              ease: 'linear',
            }}
          />
        )
      })}

      {/* Trophy SVG */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], filter: [`drop-shadow(0 0 8px ${color})`, `drop-shadow(0 0 20px ${color})`, `drop-shadow(0 0 8px ${color})`] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="64" height="80" viewBox="0 0 64 80" fill="none">
          {/* Cup */}
          <path
            d="M12 4 H52 V36 C52 52 42 62 32 64 C22 62 12 52 12 36 Z"
            fill={`${color}30`}
            stroke={color}
            strokeWidth="2"
          />
          {/* Handles */}
          <path d="M12 10 C4 10 4 30 12 30" stroke={color} strokeWidth="2" fill="none" />
          <path d="M52 10 C60 10 60 30 52 30" stroke={color} strokeWidth="2" fill="none" />
          {/* Stem */}
          <rect x="28" y="64" width="8" height="10" fill={color} opacity={0.8} />
          {/* Base */}
          <rect x="16" y="74" width="32" height="4" rx="2" fill={color} opacity={0.9} />
          {/* Star */}
          <text x="32" y="40" textAnchor="middle" fill={color} fontSize="20" fontWeight="bold">
            ★
          </text>
        </svg>
      </motion.div>

      {/* Ray beams */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.div
          key={i}
          className="absolute w-0.5 rounded-full"
          style={{
            height: 20,
            backgroundColor: color,
            top: '50%',
            left: '50%',
            marginLeft: -1,
            transformOrigin: '50% 0',
            transform: `rotate(${angle}deg) translateY(-48px)`,
            opacity: 0.5,
          }}
          animate={{ opacity: [0.3, 0.8, 0.3], scaleY: [1, 1.3, 1] }}
          transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
