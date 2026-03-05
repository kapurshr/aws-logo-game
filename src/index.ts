import readline from 'readline';
import chalk from 'chalk';
import {
  GameState,
  createInitialState,
  activeTeamForRound,
  applyAnswer,
  advanceRound,
} from './state.js';
import { LOGOS } from './logos.js';
import { saveState, loadState, clearState } from './storage.js';
import {
  renderSetup,
  renderConferring,
  renderAwaitingAnswer,
  renderSteal,
  renderRoundComplete,
  renderResults,
  renderTimer,
} from './renderer.js';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function prompt(question: string): Promise<string> {
  return new Promise(resolve => rl.question(question, answer => resolve(answer.trim().toUpperCase())));
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTimer(seconds: number): Promise<void> {
  const end = Date.now() + seconds * 1000;
  while (true) {
    const remaining = Math.max(0, Math.round((end - Date.now()) / 1000));
    renderTimer(remaining);
    if (remaining <= 0) break;
    await sleep(250);
  }
  console.log();
}

function validateChoice(input: string): 'A' | 'B' | 'C' | 'D' | 'P' | null {
  if (['A', 'B', 'C', 'D', 'P'].includes(input)) return input as 'A' | 'B' | 'C' | 'D' | 'P';
  return null;
}

function isCorrect(state: GameState, choice: string): boolean {
  const logoIndex = state.logoOrder[state.currentRound - 1];
  const logo = LOGOS[logoIndex];
  return choice === logo.correctOption;
}

async function playRound(state: GameState): Promise<GameState> {
  let s = { ...state };

  // Conferring phase — show logo (no options), run timer while teams confer
  // Timer runs here with NO readline active, avoiding any stdout conflict
  s.phase = 'conferring';
  saveState(s);
  renderConferring(s);
  await runTimer(30);

  // Timer done — wait for host to reveal options
  console.log('\n  ' + chalk.gray('Time! Press ENTER to reveal options...'));
  await prompt('');

  // Show options, get answer — no timer running, clean input
  s.phase = 'awaiting-answer';
  saveState(s);
  renderAwaitingAnswer(s);

  // Active team's answer
  let activeAnswer: string | null = null;
  let activeCorrect = false;

  while (true) {
    const raw = await prompt('  > ');
    const choice = validateChoice(raw);
    if (!choice) {
      console.log(chalk.yellow('  Please enter A, B, C, D, or P to pass.'));
      continue;
    }
    if (choice === 'P') {
      activeAnswer = null;
      break;
    }
    activeAnswer = choice;
    activeCorrect = isCorrect(s, choice);
    break;
  }

  const logoIndex = s.logoOrder[s.currentRound - 1];
  const logo = LOGOS[logoIndex];

  // Steal opportunity — only if active team answered (not passed) and got it wrong
  let stealAnswer: string | null = null;
  let stealCorrect = false;

  if (activeAnswer !== null && !activeCorrect) {
    s.phase = 'steal';
    saveState(s);
    renderSteal(s, activeAnswer);

    while (true) {
      const raw = await prompt('  > ');
      const choice = validateChoice(raw);
      if (!choice) {
        console.log(chalk.yellow('  Please enter A, B, C, D, or P to pass.'));
        continue;
      }
      if (choice === 'P') {
        stealAnswer = null;
        break;
      }
      stealAnswer = choice;
      stealCorrect = isCorrect(s, choice);
      break;
    }
  }

  // Score
  const scoredBySteal = stealAnswer !== null && stealCorrect;
  const scoredByActive = activeCorrect;
  const scored = scoredByActive || scoredBySteal;

  s = applyAnswer(s, activeCorrect ? activeAnswer : stealAnswer, scored, scoredBySteal);

  // Record round result
  s.rounds = [...s.rounds, {
    roundNumber: s.currentRound,
    logoId: logo.id,
    activeTeam: activeTeamForRound(s.currentRound),
    activeTeamAnswer: activeAnswer,
    activeTeamCorrect: activeCorrect,
    stealTeamAnswer: stealAnswer,
    stealTeamCorrect: stealCorrect,
  }];

  s.phase = 'round-complete';
  saveState(s);
  renderRoundComplete(s, scored, logo.service, scoredBySteal);
  await prompt('');

  // Advance to next round
  s = advanceRound(s);
  saveState(s);
  return s;
}

async function main() {
  // Check for a saved game
  let state: GameState;
  const saved = loadState();

  if (saved) {
    process.stdout.write('\x1Bc');
    console.log(chalk.bold.yellow('\n  AWS Logo Guessing Game\n'));
    console.log('  Found a saved game in progress.\n');
    const resume = await prompt('  Resume? (Y/N): ');
    if (resume === 'Y') {
      state = saved;
    } else {
      clearState();
      state = createInitialState();
    }
  } else {
    state = createInitialState();
  }

  // Setup screen
  if (state.phase === 'setup') {
    renderSetup(state);
    await prompt('');
    state.phase = 'conferring';
    saveState(state);
  }

  // Main game loop
  while (state.currentRound <= state.totalRounds && state.phase !== 'results') {
    state = await playRound(state);
  }

  // Results
  state.phase = 'results';
  saveState(state);
  renderResults(state);

  const again = await prompt('');
  rl.close();

  if (again !== 'Q') {
    clearState();
    // Restart by re-running the script
    const { spawn } = await import('child_process');
    const child = spawn(process.execPath, ['--import', 'tsx', process.argv[1]], {
      stdio: 'inherit',
      env: { ...process.env },
    });
    child.on('exit', code => process.exit(code ?? 0));
  } else {
    clearState();
    process.exit(0);
  }
}

main().catch(err => {
  console.error(chalk.red('\nError:'), err);
  rl.close();
  process.exit(1);
});
