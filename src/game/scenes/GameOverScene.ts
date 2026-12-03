export interface GameOverPayload {
  isLevelMode: boolean;
  reason: string;
  score: number;
  distance: number;
  coins: number;
  themeName: string;
  isNewRecord: boolean;
}

export function buildGameOverTitle(payload: GameOverPayload): string {
  return payload.isLevelMode ? '挑战未完成！' : '骑行结束！';
}
