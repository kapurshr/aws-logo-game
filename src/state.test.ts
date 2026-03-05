import { describe, it, expect } from 'vitest';
import { createInitialState, applyAnswer, activeTeamForRound } from './state.js';

describe('activeTeamForRound', () => {
  it('returns A for odd rounds', () => {
    expect(activeTeamForRound(1)).toBe('A');
    expect(activeTeamForRound(3)).toBe('A');
  });
  it('returns B for even rounds', () => {
    expect(activeTeamForRound(2)).toBe('B');
    expect(activeTeamForRound(4)).toBe('B');
  });
});

describe('applyAnswer', () => {
  it('awards point to active team on correct answer', () => {
    const state = createInitialState();
    const next = applyAnswer(state, 'A', true, false);
    expect(next.teamA.score).toBe(1);
    expect(next.teamB.score).toBe(0);
  });
  it('awards point to steal team on correct steal', () => {
    const state = createInitialState();
    // round 1 = team A active, so steal team = B
    const next = applyAnswer(state, 'A', true, true);
    expect(next.teamB.score).toBe(1);
  });
  it('awards no point on incorrect steal', () => {
    const state = createInitialState();
    const next = applyAnswer(state, 'A', false, true);
    expect(next.teamA.score).toBe(0);
    expect(next.teamB.score).toBe(0);
  });
  it('awards no point on pass', () => {
    const state = createInitialState();
    const next = applyAnswer(state, null, false, false);
    expect(next.teamA.score).toBe(0);
    expect(next.teamB.score).toBe(0);
  });
});
