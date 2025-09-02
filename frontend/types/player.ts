import GameType from "./game";

interface PlayerType {
  _id:string;
  name: string;
  games: [GameType];
}
