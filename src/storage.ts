import fs from 'fs';
import path from 'path';
import { GameState } from './state.js';

const SAVE_PATH = path.join(process.cwd(), 'game-state.json');

export function saveState(state: GameState): void {
  fs.writeFileSync(SAVE_PATH, JSON.stringify(state, null, 2));
}

export function loadState(): GameState | null {
  if (!fs.existsSync(SAVE_PATH)) return null;
  try {
    const raw = fs.readFileSync(SAVE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as GameState;
    if (parsed.schemaVersion !== 1) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearState(): void {
  if (fs.existsSync(SAVE_PATH)) fs.unlinkSync(SAVE_PATH);
}
