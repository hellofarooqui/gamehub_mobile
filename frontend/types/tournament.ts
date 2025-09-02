import GameType from "./game";
import { PointsTableType } from "./pointsTable";
import TeamType from "./team";
import UserType from "./user";

interface TournamentType {
    _id: string;
    name: string,
    description:string;
    startDate: Date;
    endDate: Date;
    games : [GameType];
    teams: [TeamType];
    enrolledUser: [UserType];
    status: 'scheduled' | 'live' | 'completed' | 'cancelled';
    pointsTable: PointsTableType | null;
    createdAt: Date;
    updatedAt: Date;
}

export default TournamentType;