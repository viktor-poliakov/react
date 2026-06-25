import { useState } from "react";

import { AUTH_STORAGE } from "../../constants";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }) {
  const isLogin = Boolean(JSON.parse(localStorage.getItem(AUTH_STORAGE)));

  const [isAuth, setIsAuth] = useState(isLogin);

  return <AuthContext.Provider value={{ isAuth, setIsAuth }}>{children}</AuthContext.Provider>;
}
