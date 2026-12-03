import { LEVEL_CONFIGS, getLevelById } from './levelConfig';
import { LevelConfig, ProgressData } from '../types';

export class LevelManager {
  getLevel(id: number): LevelConfig {
    return getLevelById(id);
  }

  getLevelsByDifficulty(diff: LevelConfig['difficulty']): LevelConfig[] {
    return LEVEL_CONFIGS.filter((l) => l.difficulty === diff);
  }

  getHighestUnlockedLevelId(progress: ProgressData): number {
    return Math.max(1, ...progress.unlockedLevels);
  }

  isUnlocked(progress: ProgressData, levelId: number): boolean {
    return progress.unlockedLevels.includes(levelId);
  }

  unlockNextLevel(progress: ProgressData, clearedLevelId: number): ProgressData {
    const nextUnlocked = new Set(progress.unlockedLevels);
    const nextCompleted = new Set(progress.completedLevels);
    nextCompleted.add(clearedLevelId);
    if (clearedLevelId < 9) nextUnlocked.add(clearedLevelId + 1);
    const nextLevelId = Math.min(9, clearedLevelId + 1);
    return {
      ...progress,
      unlockedLevels: Array.from(nextUnlocked).sort((a, b) => a - b),
      completedLevels: Array.from(nextCompleted).sort((a, b) => a - b),
      selectedLevelId: nextLevelId,
      selectedDifficulty: getLevelById(nextLevelId).difficulty
    };
  }
}
