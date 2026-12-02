import { createContext, useContext, useReducer, type ReactNode } from 'react';

type State = { user: string | null };
type Action = { type: 'login'; user: string } | { type: 'logout' };

const reducer = (s: State, a: Action): State =>
  a.type === 'login' ? { user: a.user } : { user: null };

interface AuthValue { user: string | null; login: (email: string, password: string) => boolean; logout: () => void }
const AuthContext = createContext<AuthValue | null>(null);

// Demo credentials only. Real apps verify on the server.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { user: localStorage.getItem('ems-user') });

  const login = (email: string, password: string) => {
    if (email === 'admin@company.com' && password === 'admin123') {
      localStorage.setItem('ems-user', email);
      dispatch({ type: 'login', user: email });
      return true;
    }
    return false;
  };
  const logout = () => { localStorage.removeItem('ems-user'); dispatch({ type: 'logout' }); };

  return <AuthContext.Provider value={{ user: state.user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
