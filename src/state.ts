export type GamePhase =
  | 'setup'
  | 'conferring'
  | 'awaiting-answer'
  | 'steal'
  | 'round-complete'
  | 'results';

export interface TeamState {
  name: string;
  score: number;
}

export interface RoundResult {
  roundNumber: number;
  logoId: number;
  activeTeam: 'A' | 'B';
  activeTeamAnswer: string | null;
  activeTeamCorrect: boolean;
  stealTeamAnswer: string | null;
  stealTeamCorrect: boolean;
}

export interface GameState {
  schemaVersion: number;
  phase: GamePhase;
  teamA: TeamState;
  teamB: TeamState;
  currentRound: number; // 1-indexed
  totalRounds: number;
  rounds: RoundResult[];
  // shuffle order: array of logo indices (0-14) in play order
  logoOrder: number[];
}

export function activeTeamForRound(round: number): 'A' | 'B' {
  return round % 2 === 1 ? 'A' : 'B';
}

export function stealTeamForRound(round: number): 'A' | 'B' {
  return round % 2 === 1 ? 'B' : 'A';
}

export function createInitialState(): GameState {
  const logoOrder = Array.from({ length: 15 }, (_, i) => i);
  // shuffle
  for (let i = logoOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [logoOrder[i], logoOrder[j]] = [logoOrder[j], logoOrder[i]];
  }
  return {
    schemaVersion: 1,
    phase: 'setup',
    teamA: { name: 'Team A', score: 0 },
    teamB: { name: 'Team B', score: 0 },
    currentRound: 1,
    totalRounds: 15,
    rounds: [],
    logoOrder,
  };
}

/**
 * Apply an answer result and return updated state (immutable).
 * @param answer - 'A'|'B'|'C'|'D' or null (pass)
 * @param correct - whether the answer was correct
 * @param isSteal - whether this is the steal attempt
 */
export function applyAnswer(
  state: GameState,
  answer: string | null,
  correct: boolean,
  isSteal: boolean
): GameState {
  const activeTeam = activeTeamForRound(state.currentRound);
  const stealTeam = stealTeamForRound(state.currentRound);
  const scoringTeam = isSteal ? stealTeam : activeTeam;

  const newState = { ...state };
  // Award point if: non-steal with correct answer, OR steal attempt with an answer given
  const shouldAward = answer !== null && (isSteal || correct);
  if (shouldAward) {
    if (scoringTeam === 'A') {
      newState.teamA = { ...state.teamA, score: state.teamA.score + 1 };
    } else {
      newState.teamB = { ...state.teamB, score: state.teamB.score + 1 };
    }
  }
  return newState;
}

export function advanceRound(state: GameState): GameState {
  const next = state.currentRound + 1;
  return {
    ...state,
    currentRound: next,
    phase: next > state.totalRounds ? 'results' : 'conferring',
  };
}
