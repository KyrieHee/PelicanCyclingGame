import React from 'react';
import { DIFFICULTY_META } from '../game/levels/levelConfig';
import { isDifficultyUnlocked } from '../game/levels/levelProgress';
import { DifficultyId, ProgressData } from '../game/types';

interface Props {
  progress: ProgressData;
  selected: DifficultyId;
  onSelect: (diff: DifficultyId) => void;
}

export const DifficultySelector: React.FC<Props> = ({ progress, selected, onSelect }) => {
  const diffs: DifficultyId[] = ['easy', 'medium', 'hard'];
  return (
    <div className="diff-tabs">
      {diffs.map((d) => {
        const meta = DIFFICULTY_META[d];
        const unlocked = isDifficultyUnlocked(progress, d);
        const stars = meta.levelIds.reduce((s, id) => s + (progress.levelStars[id] || 0), 0);
        return (
          <button
            key={d}
            className={`diff-tab ${d} ${selected === d ? 'active' : ''} ${unlocked ? '' : 'locked'}`}
            onClick={() => onSelect(d)}
          >
            <div className="dt-title">
              <span>{d === 'easy' ? '🌿' : d === 'medium' ? '🌊' : '⚡'} {meta.name}</span>
              <span>{unlocked ? `${stars}/9 ★` : '🔒 未解锁'}</span>
            </div>
            <div className="dt-sub">{meta.title} · {meta.zone}</div>
          </button>
        );
      })}
    </div>
  );
};
