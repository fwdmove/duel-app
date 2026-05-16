'use client'

interface GlowTextProps {
  text: string
  color: string
  glowColor?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
  pulse?: boolean
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'
}

const sizeMap = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
}

export default function GlowText({
  text,
  color,
  glowColor,
  size = 'md',
  pulse = false,
  className = '',
  as: Tag = 'span',
}: GlowTextProps) {
  const glow = glowColor ?? color
  const style = {
    color,
    textShadow: `0 0 8px ${glow}, 0 0 20px ${glow}66, 0 0 40px ${glow}33`,
  }

  return (
    <Tag
      className={`font-orbitron tracking-wider ${sizeMap[size]} ${pulse ? 'animate-glow-pulse' : ''} ${className}`}
      style={style}
    >
      {text}
    </Tag>
  )
}
