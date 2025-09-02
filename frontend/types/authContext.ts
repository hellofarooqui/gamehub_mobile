import UserType from "./user";

export interface AuthContextType {
  user: UserType | null;
  token: string | null;
  login: (token: string) =>void;
  logout: () => void;
  authLoading: boolean;
}
