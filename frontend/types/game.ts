import TeamType from "./team";

interface GameType {
  _id: string;
  name: string;
  tournament: string;
  teams: [TeamType];
  winner: TeamType | null;
  scheduledDate?: Date;
}

export default GameType;