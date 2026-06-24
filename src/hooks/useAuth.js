import { useContext } from "react";

import { AuthContext } from "../Auth/AuthProvider";

export function useAuth() {
  return useContext(AuthContext);
}
