'use client'

import { motion, AnimatePresence } from 'framer-motion'
import type { Fighter } from '@/engine/types'
import FighterPortrait from '@/components/roster/FighterPortrait'
import HealthBar from './HealthBar'
import HitEffect from './HitEffect'

interface FighterBattleCardProps {
  fighter: Fighter
  hp: number
  isAttacking: boolean
  hitTrigger: number
  isKO: boolean
  side: 'red' | 'blue'
}

const teamColors = {
  red: { primary: '#FF3030', glow: '#FF6060', border: 'rgba(255,48,48,0.3)', bg: 'rgba(26,0,0,0.9)' },
  blue: { primary: '#1E90FF', glow: '#60C0FF', border: 'rgba(30,144,255,0.3)', bg: 'rgba(0,10,26,0.9)' },
}

export default function FighterBattleCard({
  fighter,
  hp,
  isAttacking,
  hitTrigger,
  isKO,
  side,
}: FighterBattleCardProps) {
  const colors = teamColors[side]

  return (
    <motion.div
      className="relative rounded-xl overflow-hidden flex flex-col items-center"
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        boxShadow: isAttacking
          ? `0 0 30px 8px ${colors.primary}50, inset 0 0 20px ${colors.primary}10`
          : `0 0 10px ${colors.primary}20`,
        minWidth: 200,
        transition: 'box-shadow 0.2s ease',
      }}
      animate={
        isAttacking
          ? { scale: [1, 1.03, 1], transition: { duration: 0.4 } }
          : isKO
            ? { filter: 'grayscale(1) brightness(0.4)', transition: { duration: 0.6 } }
            : {}
      }
    >
      {/* Hit shake */}
      <motion.div
        className="w-full flex flex-col items-center"
        animate={
          hitTrigger > 0
            ? { x: [0, 10, -10, 6, -6, 0], transition: { duration: 0.4 } }
            : {}
        }
        key={`shake-${hitTrigger}`}
      >
        {/* Portrait */}
        <div className="pt-4 pb-2 relative">
          <FighterPortrait config={fighter.portraitConfig} photoUrl={fighter.photoUrl} size="md" animated={!isKO} />
          <HitEffect trigger={hitTrigger} color={side === 'red' ? '#FF3030' : '#1E90FF'} team={side} />
        </div>

        {/* Name */}
        <p
          className="font-cinzel text-sm font-bold tracking-wide px-4 text-center"
          style={{ color: colors.primary, textShadow: `0 0 8px ${colors.glow}` }}
        >
          {fighter.name}
        </p>
        <p className="font-rajdhani text-xs text-white/40 tracking-wider text-center px-2">
          {fighter.epithet}
        </p>

        {/* HP bar */}
        <div className="w-full px-4 pb-4 pt-2">
          <HealthBar current={hp} team={side} label="HP" />
        </div>
      </motion.div>

      {/* KO overlay */}
      <AnimatePresence>
        {isKO && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <span
              className="font-orbitron text-2xl font-black tracking-widest"
              style={{ color: '#FF2020', textShadow: '0 0 20px #FF2020, 0 0 40px #FF2020' }}
            >
              K.O.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top accent strip */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)`,
          opacity: isAttacking ? 1 : 0.4,
          transition: 'opacity 0.2s',
        }}
      />
    </motion.div>
  )
}
