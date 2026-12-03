import { LevelManager } from '../levels/levelManager';
import { DifficultyId, LevelConfig, ProgressData } from '../types';

export interface LevelSelectViewModel {
  difficulty: DifficultyId;
  levels: LevelConfig[];
  frontierId: number;
}

export class LevelSelectScene {
  private manager = new LevelManager();

  buildViewModel(progress: ProgressData, difficulty: DifficultyId): LevelSelectViewModel {
    return {
      difficulty,
      levels: this.manager.getLevelsByDifficulty(difficulty),
      frontierId: this.manager.getHighestUnlockedLevelId(progress)
    };
  }
}
