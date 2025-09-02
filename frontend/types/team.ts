import UserType from "./user";

interface TeamType {
  _id: string;
  name: string;
  members: [];
  tournaments: [UserType];
}

export default TeamType;