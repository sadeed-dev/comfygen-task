import { createContext, useContext, useMemo, useState } from "react";
import { clearToken, clearUser, getUser, setToken, setUser } from "../utils/storage";
const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(getUser());

  const login = ({ token, user }) => {
    setToken(token);
    setUser(user);
    setUserState(user);
  };

  const logout = () => {
    clearToken();
    clearUser();
    setUserState(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
