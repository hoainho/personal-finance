
import { createContext } from 'react';

interface AuthContextType {
  username: string | null;
  login: (name: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  username: null,
  login: () => {},
  logout: () => {},
});
