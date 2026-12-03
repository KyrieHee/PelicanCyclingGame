import { DifficultyId, ProgressData } from '../types';

const STORAGE_KEY = 'pelican_cycling_save_v2';

export const DEFAULT_PROGRESS: ProgressData = {
  bestScore: 0,
  bestDistance: 0,
  totalCoins: 0,
  sfx: true,
  bgm: true,
  sunglasses: true,
  helmetColor: '#ff6b6b',
  scarfColor: '#ff922b',
  bikeColor: '#0ea5e9',
  showTouch: true,
  unlockedLevels: [1],
  completedLevels: [],
  levelStars: {},
  levelBestScores: {},
  selectedDifficulty: 'easy',
  selectedLevelId: 1
};

export function loadProgress(): ProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, unlockedLevels: [1], completedLevels: [], levelStars: {}, levelBestScores: {} };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      unlockedLevels: Array.isArray(parsed.unlockedLevels) && parsed.unlockedLevels.length ? parsed.unlockedLevels : [1],
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      levelStars: parsed.levelStars || {},
      levelBestScores: parsed.levelBestScores || {}
    };
  } catch {
    return { ...DEFAULT_PROGRESS, unlockedLevels: [1], completedLevels: [], levelStars: {}, levelBestScores: {} };
  }
}

export function saveProgress(data: ProgressData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota / privacy errors
  }
}

export function resetProgress(): ProgressData {
  const fresh = { ...DEFAULT_PROGRESS, unlockedLevels: [1], completedLevels: [], levelStars: {}, levelBestScores: {} };
  saveProgress(fresh);
  return fresh;
}

export function getTotalStars(data: ProgressData): number {
  return Object.values(data.levelStars).reduce((sum, n) => sum + (Number(n) || 0), 0);
}

export function isDifficultyUnlocked(data: ProgressData, diff: DifficultyId): boolean {
  if (diff === 'easy') return true;
  if (diff === 'medium') return [1, 2, 3].every((id) => data.completedLevels.includes(id));
  return [4, 5, 6].every((id) => data.completedLevels.includes(id));
}
