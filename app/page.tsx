'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RED_TEAM, BLUE_TEAM } from '@/data/characters'
import { useTournament } from '@/hooks/useTournament'
import type { BattleResult, Fighter } from '@/engine/types'
import { generateAbilities } from '@/engine/abilityGenerator'

import RosterScreen from '@/components/roster/RosterScreen'
import PreBattleScreen from '@/components/battle/PreBattleScreen'
import BattleScreen from '@/components/battle/BattleScreen'
import RoundResultScreen from '@/components/battle/RoundResultScreen'
import VictoryScreen from '@/components/victory/VictoryScreen'
import CharacterEditorScreen, { type EditorSubmitData } from '@/components/editor/CharacterEditorScreen'

type Screen = 'editor' | 'roster' | 'prebattle' | 'battle' | 'roundresult' | 'victory'

function buildCustomTeam(defaults: Fighter[], editorSlots: EditorSubmitData['red']): Fighter[] {
  return defaults.map((fighter, i) => {
    const slot = editorSlots[i]
    const abilities = generateAbilities(
      slot.abilities.map(desc => ({
        name: '',   // always generate a fresh name from the description
        description: desc,
      }))
    )
    return {
      ...fighter,
      name: slot.name || fighter.name,
      photoUrl: slot.photoUrl || undefined,
      abilities,
    }
  })
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>('editor')
  const [lastBattleResult, setLastBattleResult] = useState<BattleResult | null>(null)
  const [customRed, setCustomRed] = useState<Fighter[]>(RED_TEAM)
  const [customBlue, setCustomBlue] = useState<Fighter[]>(BLUE_TEAM)
  const rosterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { tournament, start, recordResult, currentMatchup, winner } = useTournament()

  const handleEditorSubmit = useCallback((data: EditorSubmitData) => {
    const red = buildCustomTeam(RED_TEAM, data.red)
    const blue = buildCustomTeam(BLUE_TEAM, data.blue)
    setCustomRed(red)
    setCustomBlue(blue)
    setScreen('roster')
    // Auto-advance to tournament after 3 s so user can see the roster
    rosterTimerRef.current = setTimeout(() => {
      start(red, blue)
      setScreen('prebattle')
    }, 3000)
  }, [start])

  const handleStartTournament = useCallback(() => {
    if (rosterTimerRef.current) clearTimeout(rosterTimerRef.current)
    start(customRed, customBlue)
    setScreen('prebattle')
  }, [start, customRed, customBlue])

  const handlePreBattleComplete = useCallback(() => {
    setScreen('battle')
  }, [])

  const handleRoundComplete = useCallback(
    (roundWinner: 'red' | 'blue', battleResult: BattleResult) => {
      setLastBattleResult(battleResult)
      recordResult(roundWinner, battleResult)
      setScreen('roundresult')
    },
    [recordResult],
  )

  const handleNextRound = useCallback(() => {
    if (tournament?.isComplete) {
      setScreen('victory')
    } else {
      setScreen('prebattle')
    }
  }, [tournament?.isComplete])

  const handlePlayAgain = useCallback(() => {
    setLastBattleResult(null)
    setScreen('editor')
  }, [])

  useEffect(() => {
    if (tournament?.isComplete && screen === 'prebattle') {
      setScreen('victory')
    }
  }, [tournament?.isComplete, screen])

  // Cleanup timer on unmount
  useEffect(() => () => { if (rosterTimerRef.current) clearTimeout(rosterTimerRef.current) }, [])

  const transitions = {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.04 },
    transition: { duration: 0.35, ease: 'easeInOut' },
  }

  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <AnimatePresence mode="wait">
        {screen === 'editor' && (
          <motion.div key="editor" {...transitions}>
            <CharacterEditorScreen onSubmit={handleEditorSubmit} />
          </motion.div>
        )}

        {screen === 'roster' && (
          <motion.div key="roster" {...transitions}>
            <RosterScreen
              redTeam={customRed}
              blueTeam={customBlue}
              onStartTournament={handleStartTournament}
            />
          </motion.div>
        )}

        {screen === 'prebattle' && currentMatchup && tournament && (
          <motion.div key={`prebattle-${tournament.currentRound}`} {...transitions}>
            <PreBattleScreen
              matchup={currentMatchup}
              roundNumber={tournament.currentRound}
              score={tournament.score}
              onAnimationComplete={handlePreBattleComplete}
            />
          </motion.div>
        )}

        {screen === 'battle' && currentMatchup && tournament && (
          <motion.div key={`battle-${tournament.currentRound}`} {...transitions}>
            <BattleScreen
              matchup={currentMatchup}
              roundNumber={tournament.currentRound}
              score={tournament.score}
              onRoundComplete={handleRoundComplete}
            />
          </motion.div>
        )}

        {screen === 'roundresult' && tournament && lastBattleResult && (
          <motion.div key={`result-${tournament.currentRound}`} {...transitions}>
            <RoundResultScreen
              winner={lastBattleResult.winner}
              winnerFighter={
                lastBattleResult.winner === 'red'
                  ? tournament.matchups[tournament.currentRound - 1].red
                  : tournament.matchups[tournament.currentRound - 1].blue
              }
              loserFighter={
                lastBattleResult.winner === 'red'
                  ? tournament.matchups[tournament.currentRound - 1].blue
                  : tournament.matchups[tournament.currentRound - 1].red
              }
              roundNumber={tournament.currentRound - 1}
              score={tournament.score}
              battleResult={lastBattleResult}
              isLastRound={tournament.isComplete}
              onNext={handleNextRound}
            />
          </motion.div>
        )}

        {screen === 'victory' && tournament && winner && (
          <motion.div key="victory" {...transitions}>
            <VictoryScreen
              winner={winner}
              score={tournament.score}
              results={tournament.results}
              teams={{ red: customRed, blue: customBlue }}
              onPlayAgain={handlePlayAgain}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
