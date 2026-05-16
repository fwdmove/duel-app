'use client'

import type { PortraitConfig, PortraitMotif } from '@/engine/types'

interface FighterPortraitProps {
  config: PortraitConfig
  photoUrl?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  animated?: boolean
  className?: string
}

const sizes = {
  xs: { w: 80, h: 100 },
  sm: { w: 120, h: 160 },
  md: { w: 180, h: 240 },
  lg: { w: 240, h: 320 },
}

function Motif({ motif, w, h }: { motif: PortraitMotif; w: number; h: number }) {
  const cx = w / 2
  const cy = h / 2

  switch (motif.type) {
    case 'aura-ring':
      return (
        <g>
          {[0.75, 0.85, 0.95].map((scale, i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy + h * 0.1}
              rx={w * scale * 0.45}
              ry={h * scale * 0.42}
              fill="none"
              stroke={i === 0 ? motif.color : motif.secondaryColor ?? motif.color}
              strokeWidth={i === 0 ? 2 : 1}
              strokeOpacity={0.5 - i * 0.12}
              style={
                motif.animation === 'pulse'
                  ? { animation: `glow-pulse ${2 + i * 0.5}s ease-in-out infinite` }
                  : {}
              }
            />
          ))}
        </g>
      )

    case 'orbiting-orbs':
      return (
        <g style={{ animation: `spin-slow 5s linear infinite`, transformOrigin: `${cx}px ${cy}px` }}>
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const rad = (angle * Math.PI) / 180
            const r = w * 0.38
            const ox = cx + Math.cos(rad) * r
            const oy = cy + Math.sin(rad) * r * 0.7
            return (
              <circle
                key={i}
                cx={ox}
                cy={oy}
                r={5 - i * 0.4}
                fill={i % 2 === 0 ? motif.color : (motif.secondaryColor ?? motif.color)}
                opacity={0.8 - i * 0.1}
              />
            )
          })}
        </g>
      )

    case 'lightning-halo':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180
            const r1 = w * 0.35
            const r2 = w * 0.45
            const x1 = cx + Math.cos(rad) * r1
            const y1 = cy + Math.sin(rad) * r1 * 0.7
            const x2 = cx + Math.cos(rad) * r2
            const y2 = cy + Math.sin(rad) * r2 * 0.7
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={motif.color}
                strokeWidth={1.5}
                strokeOpacity={0.7}
                style={{ animation: `arena-flicker ${0.5 + i * 0.3}s infinite` }}
              />
            )
          })}
        </g>
      )

    case 'halo':
      return (
        <g>
          <ellipse
            cx={cx}
            cy={cy - h * 0.3}
            rx={w * 0.3}
            ry={h * 0.06}
            fill="none"
            stroke={motif.color}
            strokeWidth={3}
            strokeOpacity={0.9}
            style={{ animation: 'glow-pulse 2s ease-in-out infinite', filter: `drop-shadow(0 0 6px ${motif.color})` }}
          />
          <ellipse
            cx={cx}
            cy={cy - h * 0.3}
            rx={w * 0.32}
            ry={h * 0.065}
            fill="none"
            stroke={motif.secondaryColor ?? motif.color}
            strokeWidth={1}
            strokeOpacity={0.4}
          />
        </g>
      )

    case 'void-sphere':
      return (
        <g>
          <circle cx={cx} cy={cy - h * 0.05} r={w * 0.18} fill={motif.color} opacity={0.9} />
          <circle cx={cx} cy={cy - h * 0.05} r={w * 0.18} fill="none" stroke={motif.secondaryColor ?? '#0080FF'} strokeWidth={2} opacity={0.6} />
          <circle cx={cx - w * 0.05} cy={cy - h * 0.1} r={w * 0.04} fill={motif.secondaryColor ?? '#0080FF'} opacity={0.8} />
        </g>
      )

    case 'wave-rings':
      return (
        <g>
          {[0.3, 0.42, 0.54].map((scale, i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy + h * 0.05}
              rx={w * scale}
              ry={h * scale * 0.5}
              fill="none"
              stroke={motif.color}
              strokeWidth={1.5 - i * 0.3}
              strokeOpacity={0.6 - i * 0.15}
              strokeDasharray="4 4"
              style={{ animation: `spin-slow ${4 + i}s linear infinite`, transformOrigin: `${cx}px ${cy}px` }}
            />
          ))}
        </g>
      )

    case 'sigil-orbit':
      return (
        <g style={{ animation: `spin-slow 8s linear infinite`, transformOrigin: `${cx}px ${cy}px` }}>
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const rad = (angle * Math.PI) / 180
            const r = w * 0.4
            const ox = cx + Math.cos(rad) * r
            const oy = cy + Math.sin(rad) * r * 0.6
            const size = 8
            return (
              <polygon
                key={i}
                points={`${ox},${oy - size} ${ox + size * 0.8},${oy + size * 0.5} ${ox - size * 0.8},${oy + size * 0.5}`}
                fill={motif.color}
                opacity={0.7}
                style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${ox}px ${oy}px` }}
              />
            )
          })}
        </g>
      )

    case 'particle-field':
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const px = (i * 37 + 15) % w
            const py = (i * 53 + 20) % h
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={2 + (i % 3)}
                fill={motif.color}
                opacity={0.5 + (i % 3) * 0.15}
                style={{ animation: `float-up ${1.5 + (i % 4) * 0.4}s ease-out infinite`, animationDelay: `${i * 0.2}s` }}
              />
            )
          })}
        </g>
      )

    case 'gravity-rings':
      return (
        <g>
          {[0.3, 0.42, 0.54, 0.66].map((scale, i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy + h * 0.15}
              rx={w * scale * 0.9}
              ry={h * scale * 0.25}
              fill="none"
              stroke={motif.color}
              strokeWidth={2 - i * 0.3}
              strokeOpacity={0.5 - i * 0.08}
              style={{
                animation: `spin-reverse ${6 + i * 2}s linear infinite`,
                transformOrigin: `${cx}px ${cy + h * 0.15}px`,
              }}
            />
          ))}
        </g>
      )

    case 'gear-rings':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={w * 0.38}
            fill="none"
            stroke={motif.color}
            strokeWidth={2}
            strokeOpacity={0.5}
            strokeDasharray="6 4"
            style={{ animation: `spin-slow 6s linear infinite`, transformOrigin: `${cx}px ${cy}px` }}
          />
          <circle
            cx={cx}
            cy={cy}
            r={w * 0.3}
            fill="none"
            stroke={motif.secondaryColor ?? motif.color}
            strokeWidth={1.5}
            strokeOpacity={0.4}
            strokeDasharray="3 6"
            style={{ animation: `spin-reverse 4s linear infinite`, transformOrigin: `${cx}px ${cy}px` }}
          />
        </g>
      )

    case 'snowflake-halo':
      return (
        <g style={{ animation: `spin-slow 8s linear infinite`, transformOrigin: `${cx}px ${cy - h * 0.28}px` }}>
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180
            const r = w * 0.2
            const x2 = cx + Math.cos(rad) * r
            const y2 = (cy - h * 0.28) + Math.sin(rad) * r
            return (
              <g key={i}>
                <line x1={cx} y1={cy - h * 0.28} x2={x2} y2={y2} stroke={motif.color} strokeWidth={1.5} strokeOpacity={0.8} />
                <circle cx={x2} cy={y2} r={2.5} fill={motif.color} opacity={0.9} />
              </g>
            )
          })}
        </g>
      )

    case 'prismatic-halo':
      return (
        <g style={{ animation: `spin-slow 10s linear infinite`, transformOrigin: `${cx}px ${cy}px` }}>
          {['#FF6060', '#FFB060', '#FFFF60', '#60FF60', '#60FFFF', '#6060FF', '#FF60FF'].map((color, i) => {
            const angle = (i * 360) / 7
            const rad = (angle * Math.PI) / 180
            const r = w * 0.44
            const ox = cx + Math.cos(rad) * r
            const oy = cy + Math.sin(rad) * r * 0.65
            return (
              <circle key={i} cx={ox} cy={oy} r={5} fill={color} opacity={0.75} />
            )
          })}
        </g>
      )

    case 'floating-shards':
    default:
      return (
        <g>
          {[0, 1, 2, 3].map(i => {
            const angle = (i * 90 + 45) * (Math.PI / 180)
            const r = w * 0.4
            const ox = cx + Math.cos(angle) * r
            const oy = cy + Math.sin(angle) * r * 0.6
            return (
              <polygon
                key={i}
                points={`${ox},${oy - 8} ${ox + 5},${oy + 5} ${ox - 5},${oy + 5}`}
                fill={motif.color}
                opacity={0.6}
              />
            )
          })}
        </g>
      )
  }
}

export default function FighterPortrait({
  config,
  photoUrl,
  size = 'md',
  animated = true,
  className = '',
}: FighterPortraitProps) {
  const { w, h } = sizes[size] ?? sizes.md
  const cx = w / 2
  const cy = h / 2

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        width: w,
        height: h,
        borderRadius: 8,
        background: config.backgroundGradient,
        boxShadow: config.silhouetteGlow,
      }}
    >
      {/* Photo layer (shown over CSS art when set) */}
      {photoUrl && (
        <img
          src={photoUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover z-20"
          style={{ borderRadius: 8 }}
        />
      )}

      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-30"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)',
        }}
      />

      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        className="absolute inset-0 z-10"
        style={{ overflow: 'visible' }}
      >
        {/* Background shimmer if needed */}
        {config.backgroundAnimation === 'shimmer' && (
          <rect
            width={w}
            height={h}
            fill="url(#shimmer)"
            opacity={0.15}
            style={animated ? { animation: 'glow-pulse 3s ease-in-out infinite' } : {}}
          />
        )}

        {/* Accent layers */}
        {config.accentLayers.map((layer, i) => {
          if (layer.type === 'svg-lines') {
            return (
              <g key={i} opacity={layer.opacity}>
                {[h * 0.3, h * 0.5, h * 0.65, h * 0.8].map((y, j) => (
                  <line
                    key={j}
                    x1={cx - w * 0.25}
                    y1={y}
                    x2={cx + w * 0.25}
                    y2={y + (j % 2 === 0 ? 5 : -5)}
                    stroke={layer.color}
                    strokeWidth={0.8}
                    style={animated && layer.animation === 'flicker' ? { animation: `arena-flicker ${1 + j * 0.4}s infinite` } : {}}
                  />
                ))}
              </g>
            )
          }
          if (layer.type === 'geometric') {
            return (
              <g key={i} opacity={layer.opacity}>
                <polygon
                  points={`${cx},${h * 0.05} ${w * 0.95},${h * 0.4} ${cx},${h * 0.75} ${w * 0.05},${h * 0.4}`}
                  fill="none"
                  stroke={layer.color}
                  strokeWidth={1}
                  style={animated && layer.animation === 'rotate'
                    ? { animation: 'spin-slow 12s linear infinite', transformOrigin: `${cx}px ${cy}px` }
                    : {}}
                />
              </g>
            )
          }
          return null
        })}

        {/* Silhouette */}
        <clipPath id={`silhouette-${config.nameColor.replace('#', '')}`}>
          <polygon points={clipPathToSvgPoints(config.silhouetteClipPath, w, h)} />
        </clipPath>

        {config.silhouetteGradient ? (
          <>
            <defs>
              <linearGradient id={`sg-${config.nameColor.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={config.silhouetteGradient.match(/#[0-9a-fA-F]{6}/g)?.[0] ?? config.silhouetteColor} />
                <stop offset="100%" stopColor={config.silhouetteGradient.match(/#[0-9a-fA-F]{6}/g)?.[1] ?? config.silhouetteColor} />
              </linearGradient>
            </defs>
            <polygon
              points={clipPathToSvgPoints(config.silhouetteClipPath, w, h)}
              fill={`url(#sg-${config.nameColor.replace('#', '')})`}
            />
          </>
        ) : (
          <polygon
            points={clipPathToSvgPoints(config.silhouetteClipPath, w, h)}
            fill={config.silhouetteColor}
          />
        )}

        {/* Motif overlay */}
        {animated && <Motif motif={config.motif} w={w} h={h} />}
      </svg>
    </div>
  )
}

function clipPathToSvgPoints(clipPath: string, w: number, h: number): string {
  const match = clipPath.match(/polygon\(([^)]+)\)/)
  if (!match) return ''
  return match[1]
    .split(',')
    .map(pair => {
      const parts = pair.trim().split(/\s+/)
      const x = parseFloat(parts[0]) * w / 100
      const y = parseFloat(parts[1]) * h / 100
      return `${x},${y}`
    })
    .join(' ')
}
