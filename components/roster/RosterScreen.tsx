'use client'

import { motion } from 'framer-motion'
import type { Fighter } from '@/engine/types'
import FighterCard from './FighterCard'
import GlowText from '@/components/ui/GlowText'

interface RosterScreenProps {
  redTeam: Fighter[]
  blueTeam: Fighter[]
  onStartTournament: () => void
}

export default function RosterScreen({ redTeam, blueTeam, onStartTournament }: RosterScreenProps) {
  return (
    <div className="h-screen bg-black text-white relative overflow-hidden flex flex-col">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(255,48,48,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(30,144,255,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Header */}
      <motion.div
        className="text-center pt-5 pb-3 shrink-0"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <GlowText text="DUEL ARENA" color="#FFFFFF" glowColor="#FFFFFF" size="3xl" as="h1" className="mb-0.5" />
        <p className="font-rajdhani text-white/30 text-xs tracking-[0.4em] uppercase">
          7 vs 7 Championship Tournament
        </p>
      </motion.div>

      {/* Team headers + grids */}
      <div className="flex gap-3 px-4 max-w-screen-2xl mx-auto w-full flex-1 min-h-0">
        {/* Red Team */}
        <div className="flex-1 flex flex-col min-h-0">
          <motion.div
            className="text-center mb-2 shrink-0"
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <GlowText text="TEAM RED" color="#FF3030" glowColor="#FF3030" size="lg" as="h2" />
            <div className="h-px bg-gradient-to-r from-transparent via-red-team to-transparent mt-1" />
          </motion.div>

          <div className="grid grid-cols-4 gap-1.5 flex-1 content-start">
            {redTeam.map((fighter, i) => (
              <FighterCard key={fighter.id} fighter={fighter} index={i} compact />
            ))}
          </div>
        </div>

        {/* VS divider */}
        <div className="flex flex-col items-center justify-center gap-2 px-2 shrink-0">
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <GlowText text="VS" color="#FFFFFF" glowColor="#FFFFFF88" size="xl" pulse />
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        </div>

        {/* Blue Team */}
        <div className="flex-1 flex flex-col min-h-0">
          <motion.div
            className="text-center mb-2 shrink-0"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <GlowText text="TEAM BLUE" color="#1E90FF" glowColor="#1E90FF" size="lg" as="h2" />
            <div className="h-px bg-gradient-to-r from-transparent via-blue-team to-transparent mt-1" />
          </motion.div>

          <div className="grid grid-cols-4 gap-1.5 flex-1 content-start">
            {blueTeam.map((fighter, i) => (
              <FighterCard key={fighter.id} fighter={fighter} index={i} compact />
            ))}
          </div>
        </div>
      </div>

      {/* Begin button */}
      <motion.div
        className="text-center py-4 shrink-0"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <motion.button
          onClick={onStartTournament}
          className="relative px-10 py-3 font-orbitron text-sm tracking-widest uppercase overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'linear-gradient(90deg, #3A0000 0%, #000000 50%, #00103A 100%)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#FFFFFF',
            boxShadow: '0 0 30px rgba(255,48,48,0.2), 0 0 30px rgba(30,144,255,0.2)',
          }}
        >
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,48,48,0.15) 0%, transparent 50%, rgba(30,144,255,0.15) 100%)',
            }}
          />
          <span className="relative">BEGIN THE TOURNAMENT</span>
        </motion.button>
      </motion.div>
    </div>
  )
}
