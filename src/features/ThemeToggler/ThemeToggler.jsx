import { THEME_STORAGE } from "../../constants";
import { useTheme } from "../../hooks/useTheme";
import cls from "./ThemeToggler.module.css";

export function ThemeToggler() {
  const { theme, setTheme } = useTheme();

  const onChangeHandler = (e) => {
    const isChecked = e.target.checked;
    const updatedTheme = isChecked ? "light" : "dark";

    setTheme(updatedTheme);
    localStorage.setItem(THEME_STORAGE, updatedTheme);

    if (!isChecked) {
      document.body.classList.add("darkLayout");
    } else {
      document.body.classList.remove("darkLayout");
    }
  };

  return (
    <label htmlFor="switch" className={cls.switch}>
      <input id="switch" type="checkbox" onChange={onChangeHandler} checked={theme === "light"} />
      <span className={cls.slider}></span>
      <span className={cls.decoration}></span>
    </label>
  );
}
