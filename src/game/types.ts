export type GameMode = 'menu' | 'playing' | 'paused' | 'victory' | 'gameover';
export type PlayType = 'level' | 'endless';
export type DifficultyId = 'easy' | 'medium' | 'hard';
export type PowerupType = 'feather' | 'boost' | 'shield' | 'magnet';
export type ObstacleType = 'rock' | 'crate' | 'puddle' | 'barrier' | 'animal' | 'pedestrian' | 'cyclist';

export interface SpecialTask {
  type: 'jump_over';
  target: number;
  label: string;
}

export interface LevelConfig {
  id: number;
  difficulty: DifficultyId;
  name: string;
  desc: string;
  theme: string;
  bgmTempo: number;
  initialSpeed: number;
  maxSpeed: number;
  acceleration: number;
  obstacleInterval: number;
  obstacleDensity: number;
  obstacleCombos: string[];
  obstacleMoveSpeed: number;
  coinProb: number;
  powerupProb: number;
  targetDistance: number;
  targetCoins: number;
  maxCollisions: number;
  specialTask: SpecialTask;
  slopeAmp: number;
  jumpGrace: number;
  rewardCoins: number;
}

export interface ProgressData {
  bestScore: number;
  bestDistance: number;
  totalCoins: number;
  sfx: boolean;
  bgm: boolean;
  sunglasses: boolean;
  helmetColor: string;
  scarfColor: string;
  bikeColor: string;
  showTouch: boolean;
  unlockedLevels: number[];
  completedLevels: number[];
  levelStars: Record<number, number>;
  levelBestScores: Record<number, number>;
  selectedDifficulty: DifficultyId;
  selectedLevelId: number;
}

export interface HudSnapshot {
  mode: GameMode;
  playType: PlayType;
  levelId: number | null;
  levelName: string;
  targetDistance: number;
  targetCoins: number;
  maxCollisions: number;
  specialTarget: number;
  distance: number;
  score: number;
  coins: number;
  collisions: number;
  jumpedObstacles: number;
  hearts: number;
  maxHearts: number;
  speedKmh: number;
  themeName: string;
  themeIcon: string;
  powers: { feather: number; boost: number; magnet: number; shield: boolean };
}
