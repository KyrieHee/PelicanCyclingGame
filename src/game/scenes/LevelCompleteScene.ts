import { LevelConfig } from '../types';

export interface LevelCompletePayload {
  level: LevelConfig;
  stars: 1 | 2 | 3;
  score: number;
  coins: number;
  collisions: number;
  jumpedObstacles: number;
  rewards: string[];
}

export function buildVictoryHeadline(stars: 1 | 2 | 3): string {
  if (stars === 3) return '太惊艳了！三星完美通关，鹈鹕赢得全场欢呼！';
  if (stars === 2) return '出色的骑行表现！再多收一点金币或减少碰撞即可冲击三星！';
  return '成功通关！继续挑战下一关或重刷三星奖励吧！';
}
