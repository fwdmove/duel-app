import type { Metadata } from 'next'
import { Orbitron, Rajdhani, Cinzel } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '700', '900'],
})

const rajdhani = Rajdhani({
  subsets: ['latin'],
  variable: '--font-rajdhani',
  weight: ['400', '500', '600', '700'],
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '700', '900'],
})

export const metadata: Metadata = {
  title: 'Duel Arena — 7 vs 7 Battle Simulator',
  description: 'An interactive cinematic battle simulator. Team Red vs Team Blue. 7 fighters per side.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} ${cinzel.variable}`}>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  )
}
