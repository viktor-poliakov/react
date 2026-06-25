import { useState } from "react";

import { THEME_STORAGE } from "../../constants";
import { ThemeContext } from "./theme-context";

export function ThemeProvider({ children }) {
  const savedTheme = localStorage.getItem(THEME_STORAGE) || "Light";
  const [theme, setTheme] = useState(savedTheme);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
