
export interface Player {
  id: string;
  name: string;
  teamId: string;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface Game {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface ScoreEntry {
  id: string;
  playerId: string;
  gameId: string;
  points: number;
  timestamp: number;
}

export interface TeamStats {
  teamId: string;
  totalPoints: number;
  gameBreakdown: Record<string, number>;
}

export interface PlayerStats {
  playerId: string;
  playerName: string;
  teamId: string;
  totalPoints: number;
  gameScores: Record<string, number>;
}
