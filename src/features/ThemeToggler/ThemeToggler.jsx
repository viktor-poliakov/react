import { THEME_STORAGE } from "../../constants";
import { useTheme } from "../../hooks/useTheme";
import cls from "./ThemeToggler.module.css";

export function ThemeToggler() {
  const { theme, setTheme } = useTheme();

  const onChangeHandler = (e) => {
    const updatedTheme = e.target.checked ? "light" : "dark";
    setTheme(updatedTheme);
    localStorage.setItem(THEME_STORAGE, updatedTheme);
  };

  return (
    <label for="switch" className={cls.switch}>
      <input id="switch" type="checkbox" onChange={onChangeHandler} checked={theme === "light"} />
      <span className={cls.slider}></span>
      <span className={cls.decoration}></span>
    </label>
  );
}
