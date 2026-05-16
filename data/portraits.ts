import type { PortraitConfig } from '@/engine/types'

export const IGNIS_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 80%, #FF4500 0%, #8B1500 40%, #000000 100%)',
  backgroundAnimation: 'pulse',
  silhouetteClipPath:
    'polygon(30% 100%, 20% 75%, 10% 60%, 8% 40%, 15% 20%, 25% 8%, 50% 0%, 75% 8%, 85% 20%, 92% 40%, 90% 60%, 80% 75%, 70% 100%)',
  silhouetteColor: '#1A0A00',
  silhouetteGradient: 'linear-gradient(180deg, #3D1200 0%, #0D0500 100%)',
  silhouetteGlow: '0 0 30px 8px rgba(255,69,0,0.7), 0 0 80px 20px rgba(255,69,0,0.3)',
  accentLayers: [
    { type: 'svg-lines', color: '#FF6A00', opacity: 0.6, animation: 'flicker' },
    { type: 'pattern-overlay', color: '#FF8C00', opacity: 0.15, animation: 'pulse' },
  ],
  motif: { type: 'aura-ring', color: '#FF4500', secondaryColor: '#FFD700', animation: 'pulse' },
  nameColor: '#FF6A00',
  nameGlowColor: '#FF4500',
}

export const MORRHA_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 50%, #1A0030 0%, #080014 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(40% 100%, 35% 80%, 20% 65%, 15% 45%, 20% 25%, 30% 10%, 50% 0%, 70% 10%, 75% 25%, 78% 45%, 72% 65%, 60% 80%, 58% 100%)',
  silhouetteColor: '#0D0018',
  silhouetteGlow: '0 0 25px 6px rgba(148,0,211,0.6), 0 0 60px 15px rgba(75,0,130,0.3)',
  accentLayers: [
    { type: 'geometric', color: '#9400D3', opacity: 0.4, animation: 'drift' },
  ],
  motif: { type: 'orbiting-orbs', color: '#9400D3', secondaryColor: '#4B0082', animation: 'reverse-spin' },
  nameColor: '#C060FF',
  nameGlowColor: '#9400D3',
}

export const SOLENNE_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 60%, #2A2218 0%, #141008 50%, #000000 100%)',
  backgroundAnimation: 'static',
  silhouetteClipPath:
    'polygon(25% 100%, 18% 70%, 10% 50%, 8% 30%, 15% 12%, 28% 2%, 50% 0%, 72% 2%, 85% 12%, 92% 30%, 90% 50%, 82% 70%, 75% 100%)',
  silhouetteColor: '#2A2010',
  silhouetteGradient: 'linear-gradient(180deg, #3D3020 0%, #1A1408 100%)',
  silhouetteGlow: '0 0 20px 5px rgba(180,130,0,0.5), 0 0 50px 12px rgba(100,70,0,0.2)',
  accentLayers: [
    { type: 'pattern-overlay', color: '#C8A000', opacity: 0.2, animation: 'pulse' },
    { type: 'svg-lines', color: '#D4A017', opacity: 0.5, animation: 'none' },
  ],
  motif: { type: 'aura-ring', color: '#D4A017', secondaryColor: '#8B6914', animation: 'continuous-rotate' },
  nameColor: '#D4A017',
  nameGlowColor: '#8B6914',
}

export const KAEL_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 40%, #001840 0%, #000820 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(38% 100%, 32% 78%, 22% 62%, 18% 42%, 22% 22%, 35% 8%, 50% 0%, 65% 8%, 78% 22%, 82% 42%, 78% 62%, 68% 78%, 62% 100%)',
  silhouetteColor: '#001030',
  silhouetteGlow: '0 0 30px 8px rgba(30,144,255,0.7), 0 0 70px 18px rgba(0,80,200,0.3)',
  accentLayers: [
    { type: 'svg-lines', color: '#1E90FF', opacity: 0.7, animation: 'flicker' },
    { type: 'geometric', color: '#00CFFF', opacity: 0.3, animation: 'drift' },
  ],
  motif: { type: 'lightning-halo', color: '#1E90FF', secondaryColor: '#FFFFFF', animation: 'spin-vary' },
  nameColor: '#60C0FF',
  nameGlowColor: '#1E90FF',
}

export const NYXARA_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 40%, #1A0A2E 0%, #080010 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(42% 100%, 38% 82%, 28% 68%, 22% 48%, 26% 28%, 38% 12%, 50% 0%, 62% 12%, 74% 28%, 78% 48%, 72% 68%, 62% 82%, 58% 100%)',
  silhouetteColor: '#100820',
  silhouetteGradient: 'linear-gradient(180deg, rgba(200,180,255,0.3) 0%, rgba(80,40,160,0.2) 100%)',
  silhouetteGlow: '0 0 25px 6px rgba(180,130,255,0.5), 0 0 60px 15px rgba(100,60,200,0.2)',
  accentLayers: [
    { type: 'geometric', color: '#C8A0FF', opacity: 0.3, animation: 'rotate' },
  ],
  motif: { type: 'gear-rings', color: '#C8A0FF', secondaryColor: '#8060D0', animation: 'spin-vary' },
  nameColor: '#E0C8FF',
  nameGlowColor: '#9060FF',
}

export const BARAK_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 70%, #2A1500 0%, #100800 50%, #000000 100%)',
  backgroundAnimation: 'pulse',
  silhouetteClipPath:
    'polygon(22% 100%, 12% 72%, 5% 52%, 4% 30%, 10% 12%, 22% 2%, 50% 0%, 78% 2%, 90% 12%, 96% 30%, 95% 52%, 88% 72%, 78% 100%)',
  silhouetteColor: '#1A1008',
  silhouetteGradient: 'linear-gradient(180deg, #2D1C10 0%, #0A0500 100%)',
  silhouetteGlow: '0 0 30px 8px rgba(255,100,0,0.4), 0 0 70px 20px rgba(150,60,0,0.2)',
  accentLayers: [
    { type: 'pattern-overlay', color: '#FF6400', opacity: 0.1, animation: 'pulse' },
  ],
  motif: { type: 'gravity-rings', color: '#FF6400', secondaryColor: '#8B3A00', animation: 'continuous-rotate' },
  nameColor: '#FF8C40',
  nameGlowColor: '#FF4000',
}

export const CELESTE_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 30%, #FFF8E0 0%, #C8A000 30%, #402000 70%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(35% 100%, 28% 75%, 5% 70%, 8% 45%, 18% 20%, 0% 30%, 15% 10%, 50% 0%, 85% 10%, 100% 30%, 82% 20%, 92% 45%, 95% 70%, 72% 75%, 65% 100%)',
  silhouetteColor: '#1A1000',
  silhouetteGradient: 'linear-gradient(180deg, #4A3800 0%, #0D0800 100%)',
  silhouetteGlow: '0 0 30px 8px rgba(255,220,0,0.7), 0 0 80px 20px rgba(200,160,0,0.3)',
  accentLayers: [
    { type: 'geometric', color: '#FFD700', opacity: 0.4, animation: 'pulse' },
    { type: 'pattern-overlay', color: '#FFFFA0', opacity: 0.15, animation: 'none' },
  ],
  motif: { type: 'halo', color: '#FFD700', secondaryColor: '#FFFFFF', animation: 'pulse' },
  nameColor: '#FFD700',
  nameGlowColor: '#FFA500',
}

export const ZERAK_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 40%, #000818 0%, #000000 100%)',
  backgroundAnimation: 'static',
  silhouetteClipPath:
    'polygon(38% 100%, 34% 78%, 26% 60%, 22% 40%, 26% 20%, 38% 6%, 50% 0%, 62% 6%, 74% 20%, 78% 40%, 74% 60%, 66% 78%, 62% 100%)',
  silhouetteColor: '#000508',
  silhouetteGlow: '0 0 20px 5px rgba(0,60,120,0.4), 0 0 50px 12px rgba(0,20,60,0.2)',
  accentLayers: [
    { type: 'pattern-overlay', color: '#0050A0', opacity: 0.1, animation: 'drift' },
  ],
  motif: { type: 'void-sphere', color: '#001830', secondaryColor: '#0080FF', animation: 'continuous-rotate' },
  nameColor: '#4080C0',
  nameGlowColor: '#0060A0',
}

export const SIREN_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 40%, #002828 0%, #000E0E 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(40% 100%, 34% 80%, 24% 62%, 20% 42%, 24% 22%, 36% 8%, 50% 0%, 64% 8%, 76% 22%, 80% 42%, 76% 62%, 66% 80%, 60% 100%)',
  silhouetteColor: '#001818',
  silhouetteGlow: '0 0 25px 6px rgba(0,200,200,0.6), 0 0 60px 15px rgba(0,120,140,0.3)',
  accentLayers: [
    { type: 'svg-lines', color: '#00FFFF', opacity: 0.4, animation: 'drift' },
  ],
  motif: { type: 'wave-rings', color: '#00DEFF', secondaryColor: '#008080', animation: 'radiate' },
  nameColor: '#00EFEF',
  nameGlowColor: '#00AAAA',
}

export const DRAVEN_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 60%, #200008 0%, #0C0002 50%, #000000 100%)',
  backgroundAnimation: 'pulse',
  silhouetteClipPath:
    'polygon(24% 100%, 15% 72%, 8% 52%, 6% 32%, 12% 14%, 24% 4%, 50% 0%, 76% 4%, 88% 14%, 94% 32%, 92% 52%, 85% 72%, 76% 100%)',
  silhouetteColor: '#1A0008',
  silhouetteGradient: 'linear-gradient(180deg, #2D0010 0%, #080003 100%)',
  silhouetteGlow: '0 0 25px 6px rgba(180,0,30,0.5), 0 0 60px 15px rgba(100,0,15,0.2)',
  accentLayers: [
    { type: 'svg-lines', color: '#CC0020', opacity: 0.4, animation: 'flicker' },
  ],
  motif: { type: 'aura-ring', color: '#CC0020', secondaryColor: '#800010', animation: 'pulse' },
  nameColor: '#FF4060',
  nameGlowColor: '#CC0020',
}

export const NAERIS_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 40%, #0A1828 0%, #020810 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(38% 100%, 30% 78%, 20% 60%, 16% 40%, 20% 18%, 34% 4%, 50% 0%, 66% 4%, 80% 18%, 84% 40%, 80% 60%, 70% 78%, 62% 100%)',
  silhouetteColor: '#0A1420',
  silhouetteGradient: 'linear-gradient(180deg, rgba(180,220,255,0.2) 0%, rgba(30,80,140,0.1) 100%)',
  silhouetteGlow: '0 0 25px 6px rgba(140,200,255,0.6), 0 0 60px 15px rgba(60,120,200,0.3)',
  accentLayers: [
    { type: 'geometric', color: '#A0D8FF', opacity: 0.25, animation: 'none' },
  ],
  motif: { type: 'snowflake-halo', color: '#C8E8FF', secondaryColor: '#4090C0', animation: 'continuous-rotate' },
  nameColor: '#C8E8FF',
  nameGlowColor: '#4090C0',
}

export const ORVYN_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 35%, #120020 0%, #070010 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(40% 100%, 36% 78%, 26% 64%, 22% 44%, 26% 24%, 36% 8%, 50% 0%, 64% 8%, 74% 24%, 78% 44%, 74% 64%, 64% 78%, 60% 100%)',
  silhouetteColor: '#100020',
  silhouetteGradient: 'linear-gradient(180deg, #200040 0%, #060010 100%)',
  silhouetteGlow: '0 0 25px 6px rgba(160,0,255,0.5), 0 0 60px 15px rgba(80,0,160,0.2)',
  accentLayers: [
    { type: 'geometric', color: '#A000FF', opacity: 0.35, animation: 'rotate' },
  ],
  motif: { type: 'sigil-orbit', color: '#C060FF', secondaryColor: '#6000CC', animation: 'spin-vary' },
  nameColor: '#C060FF',
  nameGlowColor: '#8000FF',
}

export const THERA_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 60%, #041800 0%, #010800 50%, #000000 100%)',
  backgroundAnimation: 'static',
  silhouetteClipPath:
    'polygon(38% 100%, 30% 80%, 10% 75%, 18% 58%, 14% 38%, 22% 18%, 36% 6%, 50% 0%, 64% 6%, 76% 18%, 78% 38%, 80% 58%, 90% 75%, 68% 80%, 62% 100%)',
  silhouetteColor: '#020C00',
  silhouetteGlow: '0 0 20px 5px rgba(0,160,0,0.4), 0 0 50px 12px rgba(0,80,0,0.2)',
  accentLayers: [
    { type: 'svg-lines', color: '#00CC44', opacity: 0.35, animation: 'drift' },
  ],
  motif: { type: 'particle-field', color: '#40FF80', secondaryColor: '#008040', animation: 'drift' },
  nameColor: '#60FF90',
  nameGlowColor: '#00AA44',
}

export const KOSS_PORTRAIT: PortraitConfig = {
  backgroundGradient: 'radial-gradient(ellipse at 50% 50%, #001428 0%, #000814 50%, #000000 100%)',
  backgroundAnimation: 'shimmer',
  silhouetteClipPath:
    'polygon(22% 100%, 12% 70%, 6% 50%, 5% 30%, 12% 12%, 26% 2%, 50% 0%, 74% 2%, 88% 12%, 95% 30%, 94% 50%, 88% 70%, 78% 100%)',
  silhouetteColor: '#00101E',
  silhouetteGradient: 'linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(255,100,200,0.1) 50%, rgba(100,255,180,0.15) 100%)',
  silhouetteGlow: '0 0 25px 6px rgba(80,160,255,0.5), 0 0 60px 15px rgba(40,80,200,0.2)',
  accentLayers: [
    { type: 'geometric', color: '#60A0FF', opacity: 0.3, animation: 'pulse' },
    { type: 'pattern-overlay', color: '#FF80C0', opacity: 0.1, animation: 'none' },
  ],
  motif: { type: 'prismatic-halo', color: '#80C0FF', secondaryColor: '#FF80FF', animation: 'continuous-rotate' },
  nameColor: '#80C0FF',
  nameGlowColor: '#4080FF',
}

// Re-export the type for use in portrait data
type PortraitAccentLayer = PortraitConfig['accentLayers'][number]
