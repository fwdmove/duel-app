import type { Fighter, TournamentState, Matchup, RoundResult, TeamColor, BattleResult } from './types'
import { fisherYatesShuffle } from '@/lib/utils'

export function initTournament(redTeam: Fighter[], blueTeam: Fighter[]): TournamentState {
  const shuffledRed = fisherYatesShuffle([...redTeam])
  const shuffledBlue = fisherYatesShuffle([...blueTeam])

  const matchups: Matchup[] = shuffledRed.map((fighter, i) => ({
    red: fighter,
    blue: shuffledBlue[i],
    result: null,
    battleResult: null,
  }))

  return {
    matchups,
    currentRound: 0,
    score: { red: 0, blue: 0 },
    results: [],
    isComplete: false,
  }
}

export function recordRoundResult(
  state: TournamentState,
  winner: TeamColor,
  battleResult: BattleResult,
): TournamentState {
  const currentMatchup = state.matchups[state.currentRound]
  const roundResult: RoundResult = {
    round: state.currentRound,
    winner,
    redFighter: currentMatchup.red,
    blueFighter: currentMatchup.blue,
  }

  const updatedMatchups = state.matchups.map((m, i) =>
    i === state.currentRound ? { ...m, result: winner, battleResult } : m,
  )

  const newScore = {
    red: state.score.red + (winner === 'red' ? 1 : 0),
    blue: state.score.blue + (winner === 'blue' ? 1 : 0),
  }

  const nextRound = state.currentRound + 1
  const isComplete = nextRound >= 7

  return {
    matchups: updatedMatchups,
    currentRound: nextRound,
    score: newScore,
    results: [...state.results, roundResult],
    isComplete,
  }
}

export function getTournamentWinner(state: TournamentState): TeamColor | 'draw' {
  if (state.score.red > state.score.blue) return 'red'
  if (state.score.blue > state.score.red) return 'blue'
  return 'draw'
}
