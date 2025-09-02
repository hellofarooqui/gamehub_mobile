import TournamentType from "./tournament";

interface UserType {
  _id?: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'user' | 'root-admin' | 'tournament-admin' | 'corporate-admin';
  tournaments: [TournamentType];
  createdAt?: Date;
  updatedAt?: Date;
}

export default UserType;