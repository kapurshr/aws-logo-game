import chalk from 'chalk';
import { GameState, activeTeamForRound, stealTeamForRound } from './state.js';
import { LOGOS } from './logos.js';

function clear() {
  process.stdout.write('\x1Bc');
}

function header(state: GameState) {
  const active = activeTeamForRound(state.currentRound);
  const aName = active === 'A' ? chalk.bold.blue(`[ ${state.teamA.name} ]`) : chalk.blue(state.teamA.name);
  const bName = active === 'B' ? chalk.bold.red(`[ ${state.teamB.name} ]`) : chalk.red(state.teamB.name);
  const aScore = chalk.blue(`${state.teamA.score} pts`);
  const bScore = chalk.red(`${state.teamB.score} pts`);
  const round = chalk.gray(`Round ${state.currentRound} / ${state.totalRounds}`);
  console.log(`\n  ${aName} ${aScore}    ${round}    ${bScore} ${bName}\n`);
}

function drawLogo(state: GameState) {
  const logoIndex = state.logoOrder[state.currentRound - 1];
  const logo = LOGOS[logoIndex];
  const color = (chalk as any)[logo.colorName] ?? chalk.white;
  console.log();
  for (const line of logo.art) {
    console.log('  ' + color(line));
  }
  console.log();
}

function drawOptions(state: GameState) {
  const logoIndex = state.logoOrder[state.currentRound - 1];
  const logo = LOGOS[logoIndex];
  const labels = ['A', 'B', 'C', 'D'] as const;
  for (let i = 0; i < 4; i++) {
    console.log(`  ${chalk.bold(labels[i])}) ${logo.options[i]}`);
  }
  console.log();
}

export function renderSetup(state: GameState) {
  clear();
  console.log(chalk.bold.yellow('\n  ╔══════════════════════════════╗'));
  console.log(chalk.bold.yellow('  ║   AWS Logo Guessing Game     ║'));
  console.log(chalk.bold.yellow('  ╚══════════════════════════════╝\n'));
  console.log(`  ${chalk.blue.bold(state.teamA.name)}  vs  ${chalk.red.bold(state.teamB.name)}\n`);
  console.log(chalk.gray('  15 rounds  •  30 seconds  •  4 choices per round'));
  console.log(chalk.gray('  Odd rounds: Team A answers first'));
  console.log(chalk.gray('  Even rounds: Team B answers first\n'));
  console.log('  Press ENTER to start...\n');
}

export function renderConferring(state: GameState) {
  clear();
  header(state);
  drawLogo(state);
  const active = activeTeamForRound(state.currentRound);
  const teamName = active === 'A' ? state.teamA.name : state.teamB.name;
  const teamColor = active === 'A' ? chalk.blue : chalk.red;
  console.log(chalk.bold('  Teams are conferring...'));
  console.log(chalk.gray(`  ${teamColor(teamName)} answers first this round.\n`));
  console.log('  Press ENTER when ready for the answer...\n');
}

export function renderTimer(secondsLeft: number) {
  const filled = Math.max(0, secondsLeft);
  const bar = '█'.repeat(filled).padEnd(30, '░');
  const color = secondsLeft <= 10 ? chalk.red : chalk.yellow;
  process.stdout.write(`\r  ${color(bar)} ${String(secondsLeft).padStart(2)}s  `);
}

export function renderAwaitingAnswer(state: GameState) {
  clear();
  header(state);
  drawLogo(state);
  drawOptions(state);
  const active = activeTeamForRound(state.currentRound);
  const teamName = active === 'A' ? state.teamA.name : state.teamB.name;
  const teamColor = active === 'A' ? chalk.blue.bold : chalk.red.bold;
  console.log(`  ${teamColor(teamName)} — enter A, B, C, or D  (or P to pass):\n`);
}

export function renderSteal(state: GameState, wrongAnswer: string) {
  clear();
  header(state);
  drawLogo(state);
  drawOptions(state);
  const active = activeTeamForRound(state.currentRound);
  const stealTeamName = active === 'A' ? state.teamB.name : state.teamA.name;
  const stealColor = active === 'A' ? chalk.red.bold : chalk.blue.bold;
  console.log(chalk.red(`  Wrong answer: ${wrongAnswer}\n`));
  console.log(`  ${stealColor(stealTeamName)} — steal opportunity!`);
  console.log(chalk.gray('  Enter A, B, C, or D  (or P to pass):\n'));
}

export function renderRoundComplete(
  state: GameState,
  scored: boolean,
  revealService: string,
  wasSteal: boolean
) {
  clear();
  header(state);
  drawLogo(state);
  if (scored) {
    const scoringTeam = wasSteal
      ? (activeTeamForRound(state.currentRound) === 'A' ? state.teamB.name : state.teamA.name)
      : (activeTeamForRound(state.currentRound) === 'A' ? state.teamA.name : state.teamB.name);
    console.log(chalk.green.bold(`  Correct! ${wasSteal ? '(steal) ' : ''}+1 point for ${scoringTeam}`));
  } else {
    console.log(chalk.red.bold('  No point scored.'));
  }
  console.log(chalk.white(`  Answer: ${revealService}\n`));
  console.log('  Press ENTER for next round...\n');
}

export function renderResults(state: GameState) {
  clear();
  console.log(chalk.bold.yellow('\n  ╔══════════════════════════════╗'));
  console.log(chalk.bold.yellow('  ║         FINAL RESULTS        ║'));
  console.log(chalk.bold.yellow('  ╚══════════════════════════════╝\n'));

  const aScore = state.teamA.score;
  const bScore = state.teamB.score;
  console.log(`  ${chalk.blue.bold(state.teamA.name)}: ${aScore} pts`);
  console.log(`  ${chalk.red.bold(state.teamB.name)}: ${bScore} pts\n`);

  if (aScore > bScore) {
    console.log(chalk.blue.bold(`  ** ${state.teamA.name} wins! **\n`));
  } else if (bScore > aScore) {
    console.log(chalk.red.bold(`  ** ${state.teamB.name} wins! **\n`));
  } else {
    console.log(chalk.yellow.bold("  It's a tie!\n"));
  }

  // Round review table
  console.log(chalk.gray(`  ${'Rnd'.padEnd(4)} ${'Service'.padEnd(18)} ${'Team A'.padEnd(10)} ${'Team B'.padEnd(10)}`));
  console.log(chalk.gray(`  ${'───'.padEnd(4)} ${'───────'.padEnd(18)} ${'──────'.padEnd(10)} ${'──────'.padEnd(10)}`));

  for (const r of state.rounds) {
    const logo = LOGOS[state.logoOrder[r.roundNumber - 1]];
    const aIsActive = r.activeTeam === 'A';

    const aResult = aIsActive
      ? (r.activeTeamCorrect ? chalk.green('correct') : chalk.red('wrong'))
      : (r.stealTeamCorrect ? chalk.green('steal!') : chalk.gray('─'));
    const bResult = !aIsActive
      ? (r.activeTeamCorrect ? chalk.green('correct') : chalk.red('wrong'))
      : (r.stealTeamCorrect ? chalk.green('steal!') : chalk.gray('─'));

    const rn = String(r.roundNumber).padEnd(4);
    const svc = logo.service.padEnd(18);
    console.log(`  ${rn} ${svc} ${aResult.padEnd(10)} ${bResult}`);
  }

  console.log('\n  Press ENTER to play again  or  Q + ENTER to quit.\n');
}
