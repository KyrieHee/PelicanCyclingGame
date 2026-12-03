import React, { useState } from 'react';
import { LevelMap } from './components/LevelMap';
import { LevelProgress } from './components/LevelProgress';
import { StarRating } from './components/StarRating';
import { getLevelById } from './game/levels/levelConfig';
import { LevelManager } from './game/levels/levelManager';
import { getTotalStars, loadProgress, resetProgress, saveProgress } from './game/levels/levelProgress';
import { buildVictoryHeadline, LevelCompletePayload } from './game/scenes/LevelCompleteScene';
import { DifficultyId, HudSnapshot, ProgressData } from './game/types';

const manager = new LevelManager();

export default function App() {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());
  const [screen, setScreen] = useState<'menu' | 'map' | 'playing' | 'victory' | 'reset'>('menu');
  const [victory, setVictory] = useState<LevelCompletePayload | null>(null);
  const [hud, setHud] = useState<HudSnapshot>({
    mode: 'menu', playType: 'level', levelId: 1, levelName: '阳光乡间',
    targetDistance: 350, targetCoins: 15, maxCollisions: 3, specialTarget: 4,
    distance: 0, score: 0, coins: 0, collisions: 0, jumpedObstacles: 0,
    hearts: 4, maxHearts: 4, speedKmh: 22, themeName: '阳光乡间', themeIcon: '🌻',
    powers: { feather: 0, boost: 0, magnet: 0, shield: false }
  });

  const patchProgress = (next: ProgressData) => {
    setProgress(next);
    saveProgress(next);
  };

  const handleSelectDifficulty = (d: DifficultyId) => {
    patchProgress({ ...progress, selectedDifficulty: d });
  };

  const handleStartLevel = (levelId: number) => {
    const lvl = getLevelById(levelId);
    setHud((h) => ({
      ...h,
      mode: 'playing',
      playType: 'level',
      levelId: lvl.id,
      levelName: lvl.name,
      targetDistance: lvl.targetDistance,
      targetCoins: lvl.targetCoins,
      maxCollisions: lvl.maxCollisions,
      specialTarget: lvl.specialTask.target
    }));
    setScreen('playing');
  };

  return (
    <div className="game-shell">
      {screen === 'playing' && <LevelProgress hud={hud} />}

      {screen === 'menu' && (
        <div className="overlay">
          <div className="card">
            <h1>🚲 鹈鹕骑自行车 · 九关闯关版</h1>
            <p className="subtitle">累计星数 ⭐ {getTotalStars(progress)}/27 · 最高分 {progress.bestScore}</p>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={() => setScreen('map')}>🗺️ 进入九关地图</button>
              <button className="btn btn-secondary" onClick={() => handleStartLevel(manager.getHighestUnlockedLevelId(progress))}>
                ▶️ 继续第 {manager.getHighestUnlockedLevelId(progress)} 关
              </button>
            </div>
          </div>
        </div>
      )}

      {screen === 'map' && (
        <LevelMap
          progress={progress}
          onSelectDifficulty={handleSelectDifficulty}
          onStartLevel={handleStartLevel}
          onBack={() => setScreen('menu')}
          onRequestReset={() => setScreen('reset')}
        />
      )}

      {screen === 'victory' && victory && (
        <div className="overlay">
          <div className="card">
            <h2>🎉 第 {victory.level.id} 关 · {victory.level.name}</h2>
            <StarRating stars={victory.stars} size="lg" />
            <p className="subtitle">{buildVictoryHeadline(victory.stars)}</p>
            <div className="btn-row">
              {victory.level.id < 9 && (
                <button className="btn btn-primary" onClick={() => handleStartLevel(victory.level.id + 1)}>➡️ 下一关</button>
              )}
              <button className="btn btn-secondary" onClick={() => setScreen('map')}>🗺️ 返回关卡地图</button>
            </div>
          </div>
        </div>
      )}

      {screen === 'reset' && (
        <div className="overlay">
          <div className="card">
            <h2>⚠️ 确定重置全部进度？</h2>
            <p className="subtitle">将清空所有关卡星数、解锁状态与金币记录。</p>
            <div className="btn-row">
              <button className="btn btn-secondary" onClick={() => setScreen('map')}>取消</button>
              <button className="btn btn-danger" onClick={() => { setProgress(resetProgress()); setScreen('map'); }}>确认重置</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
