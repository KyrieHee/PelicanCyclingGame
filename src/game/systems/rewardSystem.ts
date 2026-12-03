import { getTotalStars } from '../levels/levelProgress';
import { LevelConfig, ProgressData } from '../types';

export interface AchievementDef {
  id: string;
  name: string;
  check: (p: ProgressData) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_clear', name: '🚲 初出茅庐', check: (p) => p.completedLevels.length >= 1 },
  { id: 'easy_master', name: '🌿 乡间达人', check: (p) => [1, 2, 3].every((id) => p.completedLevels.includes(id)) },
  { id: 'medium_master', name: '🌊 山海征服者', check: (p) => [4, 5, 6].every((id) => p.completedLevels.includes(id)) },
  { id: 'champion', name: '🏆 鹈鹕总冠军', check: (p) => p.completedLevels.includes(9) },
  { id: 'star_15', name: '⭐ 15星收集家', check: (p) => getTotalStars(p) >= 15 },
  { id: 'star_27', name: '👑 27星满星传奇', check: (p) => getTotalStars(p) >= 27 }
];

export function collectRewardsList(level: LevelConfig, prevStars: number, nextStars: number): string[] {
  const rewards = [`🪙 通关奖励 +${level.rewardCoins} 金币`];
  if (level.id < 9) rewards.push(`🔓 解锁第 ${level.id + 1} 关`);
  if (level.id === 3) rewards.push('🌊 解锁中级模式：山海区域');
  if (level.id === 6) rewards.push('⚡ 解锁困难模式：极限区域');
  if (prevStars < 6 && nextStars >= 6) rewards.push('🚲 解锁极光翠绿自行车');
  if (prevStars < 12 && nextStars >= 12) rewards.push('👑 解锁冠军皇冠头盔');
  if (prevStars < 15 && nextStars >= 15) rewards.push('🚲 解锁皇家紫晶自行车');
  if (prevStars < 20 && nextStars >= 20) rewards.push('🏆 解锁冠军鎏金自行车');
  return rewards;
}
