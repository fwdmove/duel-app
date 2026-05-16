'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { Ability } from '@/engine/types'

interface AbilityVisualEffectProps {
  ability: Ability | null
  origin: 'red' | 'blue'
  trigger: number
}

export default function AbilityVisualEffect({ ability, origin, trigger }: AbilityVisualEffectProps) {
  if (!ability || trigger === 0) return null

  const color = ability.visualColor
  const fromLeft = origin === 'red'

  return (
    <AnimatePresence>
      <motion.div
        key={`${trigger}-${ability.id}`}
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {ability.visualEffect === 'beam' && (
          <motion.div
            className="absolute"
            style={{
              top: '45%',
              left: fromLeft ? '5%' : '95%',
              height: 4,
              background: `linear-gradient(${fromLeft ? '90deg' : '270deg'}, ${color}FF, ${color}00)`,
              boxShadow: `0 0 12px 4px ${color}80`,
              transformOrigin: fromLeft ? 'left center' : 'right center',
            }}
            initial={{ scaleX: 0, width: '90%' }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          />
        )}

        {ability.visualEffect === 'column-burst' && (
          <>
            <motion.div
              className="absolute bottom-0"
              style={{
                left: fromLeft ? '70%' : '25%',
                width: 60,
                marginLeft: -30,
                background: `linear-gradient(180deg, ${color}00, ${color}FF)`,
                boxShadow: `0 0 30px 8px ${color}80`,
              }}
              initial={{ height: 0, opacity: 1 }}
              animate={{ height: '80%', opacity: [1, 1, 0] }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 6 + (i % 3) * 3,
                  height: 6 + (i % 3) * 3,
                  backgroundColor: color,
                  bottom: '30%',
                  left: fromLeft ? `${65 + (i % 5) * 4}%` : `${20 + (i % 5) * 4}%`,
                }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: (i % 2 === 0 ? 1 : -1) * (20 + i * 8),
                  y: -(30 + i * 12),
                  opacity: 0,
                }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.03 }}
              />
            ))}
          </>
        )}

        {ability.visualEffect === 'radial-burst' && (
          <>
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="absolute rounded-full border-2"
                style={{
                  borderColor: color,
                  top: '50%',
                  left: fromLeft ? '70%' : '30%',
                  transform: 'translate(-50%, -50%)',
                  width: 20,
                  height: 20,
                  boxShadow: `0 0 10px ${color}80`,
                }}
                initial={{ scale: 0.5, opacity: 0.9 }}
                animate={{ scale: 4 + i * 2, opacity: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
              />
            ))}
          </>
        )}

        {ability.visualEffect === 'particle-spray' && (
          <>
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i / 16) * Math.PI * (fromLeft ? 1 : -1) - Math.PI / 4
              const dist = 60 + Math.random() * 80
              return (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 4 + (i % 3) * 2,
                    height: 4 + (i % 3) * 2,
                    backgroundColor: color,
                    top: `${35 + (i % 5) * 6}%`,
                    left: fromLeft ? '65%' : '35%',
                    boxShadow: `0 0 4px ${color}`,
                  }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist - 20,
                    opacity: 0,
                    scale: 0,
                  }}
                  transition={{ duration: 0.7, delay: i * 0.03 }}
                />
              )
            })}
          </>
        )}

        {ability.visualEffect === 'screen-flash' && (
          <motion.div
            className="absolute inset-0 rounded-lg"
            style={{ backgroundColor: color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        )}

        {ability.visualEffect === 'dimensional' && (
          <motion.div
            className="absolute"
            style={{
              top: '15%',
              left: fromLeft ? '55%' : '5%',
              right: fromLeft ? '5%' : '55%',
              bottom: '10%',
              background: `radial-gradient(ellipse at center, ${color}30 0%, transparent 70%)`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0.6, 0], scale: [0.8, 1.1, 1, 0.9] }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          />
        )}

        {ability.visualEffect === 'clone' && (
          <motion.div
            className="absolute"
            style={{
              top: '15%',
              left: fromLeft ? '10%' : '60%',
              width: '30%',
              height: '70%',
              background: `linear-gradient(180deg, ${color}00, ${color}40, ${color}00)`,
              filter: 'blur(4px)',
            }}
            initial={{ opacity: 0, x: fromLeft ? -20 : 20 }}
            animate={{ opacity: [0, 0.8, 0], x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        )}

        {ability.visualEffect === 'drain-tendril' && (
          <svg className="absolute inset-0 w-full h-full">
            <motion.path
              d={
                fromLeft
                  ? 'M 70% 50% Q 50% 30% 30% 50%'
                  : 'M 30% 50% Q 50% 30% 70% 50%'
              }
              stroke={color}
              strokeWidth="2"
              fill="none"
              strokeOpacity="0.8"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: [1, 1, 0] }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
          </svg>
        )}

        {ability.visualEffect === 'shockwave' && (
          <motion.div
            className="absolute"
            style={{
              height: 6,
              top: '50%',
              left: fromLeft ? '5%' : '95%',
              right: fromLeft ? '95%' : '5%',
              background: `linear-gradient(${fromLeft ? '90deg' : '270deg'}, transparent, ${color}, transparent)`,
              boxShadow: `0 0 15px 5px ${color}60`,
              transformOrigin: fromLeft ? 'left center' : 'right center',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        )}

        {ability.visualEffect === 'crystal-shatter' && (
          <>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2
              return (
                <motion.div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: 10 + (i % 3) * 6,
                    height: 10 + (i % 3) * 6,
                    backgroundColor: color,
                    opacity: 0.8,
                    top: '40%',
                    left: fromLeft ? '68%' : '28%',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                  }}
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{
                    x: Math.cos(angle) * (40 + i * 8),
                    y: Math.sin(angle) * (40 + i * 8),
                    rotate: 180 + i * 45,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.6, delay: i * 0.04 }}
                />
              )
            })}
          </>
        )}

        {ability.visualEffect === 'sonic-wave' && (
          <>
            {[0, 1, 2, 3].map(i => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  top: `${30 + i * 12}%`,
                  left: fromLeft ? '5%' : '95%',
                  right: fromLeft ? '95%' : '5%',
                  height: 2,
                  background: `linear-gradient(${fromLeft ? '90deg' : '270deg'}, transparent, ${color}80, transparent)`,
                  transformOrigin: fromLeft ? 'left center' : 'right center',
                }}
                initial={{ scaleX: 0, opacity: 0.8 }}
                animate={{ scaleX: 1, opacity: 0 }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: 'easeOut' }}
              />
            ))}
          </>
        )}

        {ability.visualEffect === 'vine-extend' && (
          <svg className="absolute inset-0 w-full h-full">
            <motion.path
              d={
                fromLeft
                  ? 'M 68% 45% C 55% 35%, 45% 55%, 30% 50%'
                  : 'M 32% 45% C 45% 35%, 55% 55%, 70% 50%'
              }
              stroke={color}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: [1, 1, 0.5, 0] }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
          </svg>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
