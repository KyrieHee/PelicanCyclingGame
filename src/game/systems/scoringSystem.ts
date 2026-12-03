import { LevelConfig } from '../types';

export interface LevelEvaluation {
  passed: boolean;
  stars: 0 | 1 | 2 | 3;
  finalScore: number;
  missedReasons: string[];
}

export function evaluateLevelRun(
  level: LevelConfig,
  distance: number,
  coins: number,
  collisions: number,
  jumpedObstacles: number,
  rawScore: number
): LevelEvaluation {
  const missed: string[] = [];
  if (distance < level.targetDistance) missed.push(`距离不足（${Math.floor(distance)}/${level.targetDistance}m）`);
  if (coins < level.targetCoins) missed.push(`金币不足（${coins}/${level.targetCoins}）`);
  if (jumpedObstacles < level.specialTask.target) missed.push(`跃过障碍不足（${jumpedObstacles}/${level.specialTask.target}）`);
  if (collisions > level.maxCollisions) missed.push(`碰撞次数超过上限（${collisions}/${level.maxCollisions}）`);

  if (missed.length > 0) {
    return { passed: false, stars: 0, finalScore: Math.floor(rawScore), missedReasons: missed };
  }

  let stars: 1 | 2 | 3 = 1;
  const bonusCoins = Math.ceil(level.targetCoins * 1.25);
  const lowHits = collisions <= Math.max(0, level.maxCollisions - 1);
  if (coins >= bonusCoins || lowHits) stars = 2;
  if (coins >= bonusCoins && (collisions === 0 || (level.difficulty === 'easy' && collisions <= 1))) {
    stars = 3;
  }

  const finalScore = Math.floor(rawScore + level.rewardCoins * 5 + stars * 150);
  return { passed: true, stars, finalScore, missedReasons: [] };
}
