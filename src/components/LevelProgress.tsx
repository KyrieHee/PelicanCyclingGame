import React from 'react';
import { HudSnapshot } from '../game/types';

export const LevelProgress: React.FC<{ hud: HudSnapshot }> = ({ hud }) => {
  if (hud.playType !== 'level' || !hud.levelId) return null;
  const pct = Math.min(100, Math.floor((hud.distance / Math.max(1, hud.targetDistance)) * 100));

  return (
    <div className="level-progress-wrap">
      <div className="lp-bar-box">
        <span>{pct}%</span>
        <div className="lp-track"><div className="lp-fill" style={{ width: `${pct}%` }} /></div>
      </div>
      <div className="lp-tasks">
        <span className={`lp-task ${hud.distance >= hud.targetDistance ? 'done' : ''}`}>🏁 {hud.distance}/{hud.targetDistance}m</span>
        <span className={`lp-task ${hud.coins >= hud.targetCoins ? 'done' : ''}`}>🪙 {hud.coins}/{hud.targetCoins}</span>
        <span className={`lp-task ${hud.collisions >= hud.maxCollisions ? 'warn' : ''}`}>💥 碰撞 {hud.collisions}/{hud.maxCollisions}</span>
        <span className={`lp-task ${hud.jumpedObstacles >= hud.specialTarget ? 'done' : ''}`}>🪽 跃过 {hud.jumpedObstacles}/{hud.specialTarget}</span>
      </div>
    </div>
  );
};
