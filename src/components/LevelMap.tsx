import React from 'react';
import { LevelSelectScene } from '../game/scenes/LevelSelectScene';
import { getTotalStars } from '../game/levels/levelProgress';
import { ACHIEVEMENTS } from '../game/systems/rewardSystem';
import { DifficultyId, ProgressData } from '../game/types';
import { DifficultySelector } from './DifficultySelector';
import { StarRating } from './StarRating';

interface Props {
  progress: ProgressData;
  onSelectDifficulty: (d: DifficultyId) => void;
  onStartLevel: (levelId: number) => void;
  onBack: () => void;
  onRequestReset: () => void;
}

const scene = new LevelSelectScene();

export const LevelMap: React.FC<Props> = ({ progress, onSelectDifficulty, onStartLevel, onBack, onRequestReset }) => {
  const vm = scene.buildViewModel(progress, progress.selectedDifficulty);
  const totalStars = getTotalStars(progress);

  return (
    <div className="overlay">
      <div className="card wide">
        <div className="map-header">
          <div>
            <h2>🗺️ 九关闯关地图</h2>
            <p className="subtitle">依次完成简单、中级、困难三大区域共 9 个关卡</p>
          </div>
          <div className="map-stats">
            <span className="stat-chip star">⭐ {totalStars} / 27</span>
            <span className="stat-chip">🪙 {progress.totalCoins}</span>
            <button className="btn btn-secondary" onClick={onBack}>🏠 返回主页</button>
          </div>
        </div>

        <DifficultySelector
          progress={progress}
          selected={vm.difficulty}
          onSelect={onSelectDifficulty}
        />

        <div className={`zone-map ${vm.difficulty}`}>
          <div className="route-line" />
          <div className="route-nodes">
            {vm.levels.map((lvl) => {
              const unlocked = progress.unlockedLevels.includes(lvl.id);
              const earned = progress.levelStars[lvl.id] || 0;
              const best = progress.levelBestScores[lvl.id] || 0;
              const isCurrent = unlocked && lvl.id === vm.frontierId;
              return (
                <div
                  key={lvl.id}
                  className={`level-node ${unlocked ? '' : 'locked'} ${isCurrent ? 'current' : ''}`}
                  onClick={() => unlocked && onStartLevel(lvl.id)}
                >
                  <div className="ln-num">第 {lvl.id} 关</div>
                  <div className="ln-name">{unlocked ? '🏁' : '🔒'} {lvl.name}</div>
                  <div className="ln-desc">{lvl.desc}</div>
                  {unlocked ? <StarRating stars={earned} /> : <div className="ln-stars">🔒</div>}
                  <div className="ln-meta">目标 {lvl.targetDistance}m · 🪙{lvl.targetCoins} · 最佳 {best}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="milestone-box">
          <div className="badge-list">
            {ACHIEVEMENTS.map((a) => (
              <span key={a.id} className={`ach-badge ${a.check(progress) ? 'unlocked' : ''}`}>{a.name}</span>
            ))}
          </div>
          <button className="btn btn-danger" onClick={onRequestReset}>🗑️ 重置进度</button>
        </div>
      </div>
    </div>
  );
};
