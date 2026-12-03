import { DifficultyId, LevelConfig } from '../types';

export const DIFFICULTY_META: Record<DifficultyId, { id: DifficultyId; name: string; title: string; zone: string; levelIds: number[] }> = {
  easy: { id: 'easy', name: '简单模式', title: '新手骑行', zone: '绿色乡间区域', levelIds: [1, 2, 3] },
  medium: { id: 'medium', name: '中级模式', title: '进阶骑行', zone: '蓝色山海区域', levelIds: [4, 5, 6] },
  hard: { id: 'hard', name: '困难模式', title: '极限骑行', zone: '紫色极限区域', levelIds: [7, 8, 9] }
};

export const LEVEL_CONFIGS: LevelConfig[] = [
  {
    id: 1, difficulty: 'easy', name: '阳光乡间', desc: '熟悉基本操作，躲避少量石头',
    theme: 'countryside', bgmTempo: 285, initialSpeed: 245, maxSpeed: 305, acceleration: 14,
    obstacleInterval: 480, obstacleDensity: 0.65, obstacleCombos: ['single_rock', 'rock_with_coin_arc'],
    obstacleMoveSpeed: 0, coinProb: 0.86, powerupProb: 0.72,
    targetDistance: 350, targetCoins: 15, maxCollisions: 3,
    specialTask: { type: 'jump_over', target: 4, label: '跳跃越过 4 个障碍' },
    slopeAmp: 0, jumpGrace: 1.15, rewardCoins: 30
  },
  {
    id: 2, difficulty: 'easy', name: '森林小径', desc: '增加木箱、水坑和连续障碍',
    theme: 'forest', bgmTempo: 272, initialSpeed: 265, maxSpeed: 335, acceleration: 16,
    obstacleInterval: 430, obstacleDensity: 0.78, obstacleCombos: ['single_crate', 'single_puddle', 'rock_crate_pair'],
    obstacleMoveSpeed: 25, coinProb: 0.84, powerupProb: 0.68,
    targetDistance: 450, targetCoins: 20, maxCollisions: 3,
    specialTask: { type: 'jump_over', target: 6, label: '跳跃越过 6 个障碍' },
    slopeAmp: 8, jumpGrace: 1.12, rewardCoins: 40
  },
  {
    id: 3, difficulty: 'easy', name: '金币大道', desc: '在躲避障碍的同时收集大量金币',
    theme: 'countryside', bgmTempo: 260, initialSpeed: 280, maxSpeed: 355, acceleration: 18,
    obstacleInterval: 405, obstacleDensity: 0.82, obstacleCombos: ['rock_with_coin_arc', 'crate_coin_high', 'puddle_coin_line'],
    obstacleMoveSpeed: 35, coinProb: 0.96, powerupProb: 0.7,
    targetDistance: 520, targetCoins: 30, maxCollisions: 2,
    specialTask: { type: 'jump_over', target: 7, label: '跳跃越过 7 个障碍' },
    slopeAmp: 10, jumpGrace: 1.1, rewardCoins: 55
  },
  {
    id: 4, difficulty: 'medium', name: '山地挑战', desc: '上下坡、连续石块和路障考验',
    theme: 'mountain', bgmTempo: 242, initialSpeed: 315, maxSpeed: 405, acceleration: 22,
    obstacleInterval: 355, obstacleDensity: 0.95, obstacleCombos: ['double_rock', 'barrier_rock_seq', 'single_crate'],
    obstacleMoveSpeed: 45, coinProb: 0.78, powerupProb: 0.54,
    targetDistance: 620, targetCoins: 28, maxCollisions: 2,
    specialTask: { type: 'jump_over', target: 10, label: '跳跃越过 10 个障碍' },
    slopeAmp: 26, jumpGrace: 1.03, rewardCoins: 70
  },
  {
    id: 5, difficulty: 'medium', name: '海滨疾行', desc: '水坑、移动小动物和金币路线选择',
    theme: 'beach', bgmTempo: 232, initialSpeed: 335, maxSpeed: 430, acceleration: 24,
    obstacleInterval: 335, obstacleDensity: 1.02, obstacleCombos: ['puddle_animal_seq', 'high_low_coins', 'moving_animal'],
    obstacleMoveSpeed: 85, coinProb: 0.82, powerupProb: 0.5,
    targetDistance: 720, targetCoins: 34, maxCollisions: 2,
    specialTask: { type: 'jump_over', target: 12, label: '跳跃越过 12 个障碍' },
    slopeAmp: 12, jumpGrace: 1.0, rewardCoins: 85
  },
  {
    id: 6, difficulty: 'medium', name: '城市穿梭', desc: '行人、自行车、木箱与组合障碍',
    theme: 'city', bgmTempo: 222, initialSpeed: 350, maxSpeed: 455, acceleration: 26,
    obstacleInterval: 315, obstacleDensity: 1.08, obstacleCombos: ['cyclist_warning', 'pedestrian_crate', 'crate_barrier_combo'],
    obstacleMoveSpeed: 120, coinProb: 0.78, powerupProb: 0.48,
    targetDistance: 820, targetCoins: 38, maxCollisions: 2,
    specialTask: { type: 'jump_over', target: 14, label: '跳跃越过 14 个障碍' },
    slopeAmp: 6, jumpGrace: 1.0, rewardCoins: 100
  },
  {
    id: 7, difficulty: 'hard', name: '暴风山谷', desc: '高速骑行、连续路障和复杂起伏地形',
    theme: 'storm', bgmTempo: 204, initialSpeed: 380, maxSpeed: 495, acceleration: 30,
    obstacleInterval: 288, obstacleDensity: 1.18, obstacleCombos: ['triple_rhythm_barriers', 'barrier_puddle_jump', 'double_rock'],
    obstacleMoveSpeed: 105, coinProb: 0.76, powerupProb: 0.38,
    targetDistance: 920, targetCoins: 40, maxCollisions: 1,
    specialTask: { type: 'jump_over', target: 16, label: '跳跃越过 16 个障碍' },
    slopeAmp: 32, jumpGrace: 0.96, rewardCoins: 130
  },
  {
    id: 8, difficulty: 'hard', name: '极限赛道', desc: '移动障碍、密集水坑和精准连续跳跃',
    theme: 'snow', bgmTempo: 194, initialSpeed: 400, maxSpeed: 520, acceleration: 32,
    obstacleInterval: 274, obstacleDensity: 1.25, obstacleCombos: ['puddle_chain_jump', 'cyclist_warning', 'moving_animal_barrier'],
    obstacleMoveSpeed: 150, coinProb: 0.78, powerupProb: 0.36,
    targetDistance: 1020, targetCoins: 45, maxCollisions: 1,
    specialTask: { type: 'jump_over', target: 18, label: '跳跃越过 18 个障碍' },
    slopeAmp: 20, jumpGrace: 0.94, rewardCoins: 160
  },
  {
    id: 9, difficulty: 'hard', name: '鹈鹕冠军赛', desc: '高速组合障碍、金币雨事件与终极挑战',
    theme: 'championship', bgmTempo: 184, initialSpeed: 420, maxSpeed: 555, acceleration: 35,
    obstacleInterval: 262, obstacleDensity: 1.32, obstacleCombos: ['championship_gauntlet', 'cyclist_crate_rhythm', 'puddle_barrier_jump', 'pedestrian_crate'],
    obstacleMoveSpeed: 170, coinProb: 0.84, powerupProb: 0.34,
    targetDistance: 1150, targetCoins: 52, maxCollisions: 1,
    specialTask: { type: 'jump_over', target: 22, label: '跳跃越过 22 个障碍' },
    slopeAmp: 24, jumpGrace: 0.92, rewardCoins: 250
  }
];

export function getLevelById(id: number): LevelConfig {
  return LEVEL_CONFIGS.find((l) => l.id === id) ?? LEVEL_CONFIGS[0];
}
