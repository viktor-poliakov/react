import { useContext } from "react";

import { ThemeContext } from "../providers/Theme";

export function useTheme() {
  return useContext(ThemeContext);
}
