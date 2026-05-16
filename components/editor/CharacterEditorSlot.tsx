'use client'

import { useRef, useState } from 'react'
import type { TeamColor } from '@/engine/types'

export interface SlotData {
  name: string
  photoUrl: string
  abilities: [string, string, string, string]
}

interface CharacterEditorSlotProps {
  team: TeamColor
  slotIndex: number
  defaultName: string
  defaultAbilities: [string, string, string, string]
  onChange: (data: SlotData) => void
}

const teamColors = {
  red: { primary: '#FF3030', border: 'rgba(255,48,48,0.4)', bg: 'rgba(26,0,0,0.85)', glow: '#FF6060' },
  blue: { primary: '#1E90FF', border: 'rgba(30,144,255,0.4)', bg: 'rgba(0,10,26,0.85)', glow: '#60C0FF' },
}

export default function CharacterEditorSlot({
  team,
  slotIndex,
  defaultName,
  defaultAbilities,
  onChange,
}: CharacterEditorSlotProps) {
  const [name, setName] = useState(defaultName)
  const [photoUrl, setPhotoUrl] = useState('')
  const [abilities, setAbilities] = useState<[string, string, string, string]>(defaultAbilities)
  const fileRef = useRef<HTMLInputElement>(null)
  const colors = teamColors[team]

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPhotoUrl(url)
    onChange({ name, photoUrl: url, abilities })
  }

  function handleName(val: string) {
    setName(val)
    onChange({ name: val, photoUrl, abilities })
  }

  function handleAbility(idx: number, val: string) {
    const next = [...abilities] as [string, string, string, string]
    next[idx] = val
    setAbilities(next)
    onChange({ name, photoUrl, abilities: next })
  }

  return (
    <div
      className="rounded-lg p-2 flex flex-col gap-1.5"
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        boxShadow: `inset 0 0 12px ${colors.primary}08`,
      }}
    >
      {/* Photo + name row */}
      <div className="flex gap-2 items-start">
        {/* Photo upload */}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="shrink-0 rounded overflow-hidden flex items-center justify-center relative"
          style={{
            width: 52,
            height: 64,
            background: photoUrl ? 'transparent' : `linear-gradient(135deg, ${colors.primary}20, ${colors.primary}08)`,
            border: `1px dashed ${colors.border}`,
          }}
          title="Upload photo"
        >
          {photoUrl ? (
            <img src={photoUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
              <path d="M10 4v12M4 10h12" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" />
            </svg>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </button>

        {/* Name input */}
        <div className="flex-1 min-w-0">
          <label className="font-rajdhani text-xs uppercase tracking-wider" style={{ color: `${colors.primary}80` }}>
            Fighter {slotIndex + 1}
          </label>
          <input
            type="text"
            value={name}
            onChange={e => handleName(e.target.value)}
            maxLength={24}
            placeholder="Name"
            className="w-full mt-0.5 rounded px-2 py-1 font-cinzel text-xs bg-black/40 outline-none"
            style={{ border: `1px solid ${colors.border}`, color: colors.primary }}
          />
        </div>
      </div>

      {/* Ability inputs */}
      <div className="flex flex-col gap-1">
        {abilities.map((ab, idx) => (
          <input
            key={idx}
            type="text"
            value={ab}
            onChange={e => handleAbility(idx, e.target.value)}
            maxLength={80}
            placeholder={`Ability ${idx + 1} description…`}
            className="w-full rounded px-2 py-1 font-rajdhani text-xs bg-black/40 outline-none"
            style={{ border: `1px solid ${colors.border}40`, color: 'rgba(255,255,255,0.75)' }}
          />
        ))}
      </div>
    </div>
  )
}
