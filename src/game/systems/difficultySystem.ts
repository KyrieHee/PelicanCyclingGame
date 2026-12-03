import { LevelConfig } from '../types';

export function computeTargetSpeed(level: LevelConfig | null, distance: number): number {
  if (!level) return Math.min(540, 290 + distance * 0.11);
  const progress = Math.min(1, distance / level.targetDistance);
  return level.initialSpeed + (level.maxSpeed - level.initialSpeed) * progress;
}

export function computeSafeObstacleGap(speed: number): number {
  return Math.max(210, speed * 0.62);
}
