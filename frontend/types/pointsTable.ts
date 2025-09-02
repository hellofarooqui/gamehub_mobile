import GameType from "./game";
import TournamentType from "./tournament";

export interface GameResultType {
  game: GameType;
  result: 'win' | 'loss' | 'draw';
}

export interface TableEntryType {
  team: string;
  points: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  results: [GameResultType];
}

export interface IGameResult {
  game: GameType;
  result: 'win' | 'loss' | 'draw';
}

export interface PointsTableType {
  _id: string;
  name: string;
  tournament: TournamentType;
  entries: [TableEntryType];
}