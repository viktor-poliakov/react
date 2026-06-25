import { useContext } from "react";

import { AuthContext } from "../providers/Auth";

export function useAuth() {
  return useContext(AuthContext);
}
