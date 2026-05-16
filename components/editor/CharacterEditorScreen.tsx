'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import GlowText from '@/components/ui/GlowText'
import CharacterEditorSlot, { type SlotData } from './CharacterEditorSlot'

const DEFAULT_RED: { name: string; abilities: [string, string, string, string] }[] = [
  {
    name: 'Ignis Vael',
    abilities: [
      'Slams both fists into the ground — a column of superheated magma erupts beneath the opponent.',
      'Ignites the air around his body, creating a sustained burning aura that damages anyone in melee range.',
      'Channels volcanic pressure into his body, hardening his skin into a temporary iron-magma shell.',
      "Releases a spray of superheated shards in a wide arc, overwhelming the opponent's defenses.",
    ],
  },
  {
    name: 'Morrha Dusk',
    abilities: [
      'Dissolves into living shadow and reappears behind the opponent in an instant.',
      'Summons a blade of concentrated void-matter that phases through physical defenses.',
      "Projects a perfect copy of the opponent's last attack back at them, twisted by void energy.",
      "Releases a radial burst of void energy that disrupts the opponent's ability to dodge.",
    ],
  },
  {
    name: 'Solenne Rex',
    abilities: [
      'Locks eyes with the opponent and channels petrification energy, slowing their reflexes.',
      'Activates her full tectonic armor, dramatically boosting defense.',
      'Drives her fist into the ground, sending a seismic shockwave across the arena.',
      'Projects a shell of compressed stone that reflects a percentage of incoming damage.',
    ],
  },
  {
    name: 'Kael Theron',
    abilities: [
      'Fires a bolt that arcs repeatedly — manifests as a rapid chain of micro-strikes.',
      'Vanishes in a crack of electricity and reappears at melee range, leaving an afterimage.',
      'Condenses electrical energy into a single lance-shaped projectile of maximum voltage.',
      'Intentionally overloads his own system — massive area electrical discharge, but damages himself.',
    ],
  },
  {
    name: 'Nyxara',
    abilities: [
      'Reverses the last moments of combat locally, undoing recent damage.',
      'Freezes time in a small bubble around the opponent, locking them out of one ability reaction.',
      'Creates a copy of Nyxara displaced in time that strikes independently.',
      'Partially phases into the temporal stream — the next attack passes through harmlessly.',
    ],
  },
  {
    name: 'Barak Ironfall',
    abilities: [
      'Leaps and crashes down with full gravitational force — unstoppable against slow opponents.',
      'Creates a localized singularity that pulls the opponent toward Barak, forcing them into melee range.',
      'A single stomp radiates concentric force rings outward — inescapable area damage.',
      "Sustains a low-frequency gravity wave that drains the opponent's speed each pulse.",
    ],
  },
  {
    name: 'Celeste Vau',
    abilities: [
      'Fires a perfectly straight beam of compressed radiant energy.',
      'Refracts incoming light into a rainbow explosive dispersal — 7 beams fan outward.',
      'Erects a wall of hardened light that blocks the next ability hit entirely.',
      "A sweeping arc of divine light energy that deals area damage and disrupts the opponent's mind.",
    ],
  },
]

const DEFAULT_BLUE: { name: string; abilities: [string, string, string, string] }[] = [
  {
    name: 'Zerak Null',
    abilities: [
      'Opens a temporary singularity draining all energy from the nearby area.',
      'Channels pure entropy into the opponent, reducing all their stats gradually.',
      'Creates a dead zone between combatants where no ability energy can propagate.',
      'Detonates a collapse-point singularity at the opponent\'s location. Maximum damage at great cost.',
    ],
  },
  {
    name: 'Siren Ashveil',
    abilities: [
      'A point-blank burst of weaponized frequency — high damage and stuns speed modifier.',
      "A sustained tone that finds the opponent's structural frequency — ongoing damage.",
      "Identifies the opponent's structural frequency and shatters it — reduces their defense.",
      "Emits an anti-frequency bubble that cancels the opponent's next ability activation.",
    ],
  },
  {
    name: 'Draven Kholt',
    abilities: [
      'Channels his own pain into a berserker state — power multiplier scales with damage received.',
      'Negates the next damage calculation completely through sheer resolve.',
      "A single devastating strike targeting the opponent's structural integrity — reduces their power.",
      'A sustained chain of relentless strikes — 4 rapid damage ticks in sequence.',
    ],
  },
  {
    name: 'Naeris Thal',
    abilities: [
      'Encases the opponent in a sphere of absolute-zero ice, preventing ability activation.',
      'A hyper-focused beam of absolute cold fired with sniper precision.',
      'Drains thermal energy from the entire arena — reduces speed for both fighters.',
      'Explosive radial burst of super-cold energy — area damage and speed freeze.',
    ],
  },
  {
    name: 'Orvyn Hex',
    abilities: [
      'Places a charged sigil in the arena that detonates on contact — high burst damage.',
      'Creates a reflective arcane barrier that reverses a percentage of ability damage.',
      "Drains the opponent's Special stat, reducing the effectiveness of their next special ability.",
      'Overcharges all active sigils simultaneously for massive area damage.',
    ],
  },
  {
    name: 'Thera Wynn',
    abilities: [
      'Releases a targeted toxin burst — applies a damage-over-time effect that compounds each exchange.',
      'Floods the arena with airborne toxin spores — reduces opponent intelligence and speed.',
      'Launches a bioluminescent vine that latches onto the opponent, draining them each exchange.',
      "A concentrated dose of Thera's most complex toxin — multiplies all poison stacks by 2.",
    ],
  },
  {
    name: 'Koss Varun',
    abilities: [
      'Activates full crystal lattice armor — dramatically increases defense and reflects damage.',
      'Absorbs incoming light/energy and fires it back at double intensity.',
      'Creates an arena-spanning crystalline barrier that reduces all incoming damage.',
      'Detonates his outer crystal layer in a catastrophic explosion — maximum damage, removes armor.',
    ],
  },
]

export interface EditorSubmitData {
  red: SlotData[]
  blue: SlotData[]
}

interface CharacterEditorScreenProps {
  onSubmit: (data: EditorSubmitData) => void
}

export default function CharacterEditorScreen({ onSubmit }: CharacterEditorScreenProps) {
  const redData = useRef<SlotData[]>(
    DEFAULT_RED.map(d => ({ name: d.name, photoUrl: '', abilities: d.abilities }))
  )
  const blueData = useRef<SlotData[]>(
    DEFAULT_BLUE.map(d => ({ name: d.name, photoUrl: '', abilities: d.abilities }))
  )
  const [, forceUpdate] = useState(0)

  function handleChange(team: 'red' | 'blue', idx: number, slot: SlotData) {
    if (team === 'red') redData.current[idx] = slot
    else blueData.current[idx] = slot
    forceUpdate(n => n + 1)
  }

  function handleSubmit() {
    onSubmit({ red: redData.current, blue: blueData.current })
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(255,48,48,0.06) 0%, transparent 55%), radial-gradient(ellipse at 80% 50%, rgba(30,144,255,0.06) 0%, transparent 55%)',
        }}
      />

      {/* Header */}
      <motion.div
        className="text-center pt-5 pb-3 shrink-0 relative z-10"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <GlowText text="CUSTOMIZE YOUR FIGHTERS" color="#FFFFFF" glowColor="#FFFFFF" size="2xl" as="h1" />
        <p className="font-rajdhani text-white/30 text-xs tracking-widest uppercase mt-1">
          Upload photos · Name your fighters · Describe their abilities
        </p>
      </motion.div>

      {/* Two-column editor */}
      <div className="flex gap-3 px-4 pb-4 max-w-screen-2xl mx-auto w-full flex-1 relative z-10 overflow-y-auto">
        {/* Red Team */}
        <div className="flex-1 flex flex-col gap-2">
          <div className="text-center mb-1 shrink-0">
            <GlowText text="TEAM RED" color="#FF3030" glowColor="#FF3030" size="sm" as="h2" />
            <div className="h-px bg-gradient-to-r from-transparent via-red-team to-transparent mt-1" />
          </div>
          {DEFAULT_RED.map((d, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.04 + 0.1 }}
            >
              <CharacterEditorSlot
                team="red"
                slotIndex={i}
                defaultName={d.name}
                defaultAbilities={d.abilities}
                onChange={slot => handleChange('red', i, slot)}
              />
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="flex flex-col items-center justify-center shrink-0 px-1">
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        </div>

        {/* Blue Team */}
        <div className="flex-1 flex flex-col gap-2">
          <div className="text-center mb-1 shrink-0">
            <GlowText text="TEAM BLUE" color="#1E90FF" glowColor="#1E90FF" size="sm" as="h2" />
            <div className="h-px bg-gradient-to-r from-transparent via-blue-team to-transparent mt-1" />
          </div>
          {DEFAULT_BLUE.map((d, i) => (
            <motion.div
              key={i}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.04 + 0.1 }}
            >
              <CharacterEditorSlot
                team="blue"
                slotIndex={i}
                defaultName={d.name}
                defaultAbilities={d.abilities}
                onChange={slot => handleChange('blue', i, slot)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <motion.div
        className="text-center py-4 shrink-0 relative z-10 bg-gradient-to-t from-black via-black/90 to-transparent"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          onClick={handleSubmit}
          className="relative px-12 py-3 font-orbitron text-sm tracking-widest uppercase overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'linear-gradient(90deg, #3A0000 0%, #000000 50%, #00103A 100%)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#FFFFFF',
            boxShadow: '0 0 30px rgba(255,48,48,0.2), 0 0 30px rgba(30,144,255,0.2)',
          }}
        >
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: 'linear-gradient(90deg, rgba(255,48,48,0.15) 0%, transparent 50%, rgba(30,144,255,0.15) 100%)',
            }}
          />
          <span className="relative">GENERATE &amp; START TOURNAMENT</span>
        </motion.button>
      </motion.div>
    </div>
  )
}
