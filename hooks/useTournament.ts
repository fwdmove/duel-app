'use client'

import { useState, useCallback } from 'react'
import type { TournamentState, TeamColor, BattleResult, Fighter } from '@/engine/types'
import { initTournament, recordRoundResult, getTournamentWinner } from '@/engine/tournamentEngine'

export function useTournament() {
  const [tournament, setTournament] = useState<TournamentState | null>(null)

  const start = useCallback((redTeam: Fighter[], blueTeam: Fighter[]) => {
    setTournament(initTournament(redTeam, blueTeam))
  }, [])

  const recordResult = useCallback(
    (winner: TeamColor, battleResult: BattleResult) => {
      setTournament(prev => {
        if (!prev) return prev
        return recordRoundResult(prev, winner, battleResult)
      })
    },
    [],
  )

  const currentMatchup = tournament?.matchups[tournament.currentRound] ?? null
  const winner = tournament?.isComplete ? getTournamentWinner(tournament) : null

  return { tournament, start, recordResult, currentMatchup, winner }
}
