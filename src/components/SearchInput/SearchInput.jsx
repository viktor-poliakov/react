import cls from "./SearchInput.module.css";
import { useId } from "react";
import { SearchIcon } from "../icons";

export function SearchInput({ value, onChange }) {
  const inputId = useId();

  return (
    <div className={cls.inputContainer}>
      <label htmlFor={inputId}>
        <SearchIcon className={cls.searchIcon} />
      </label>

      <input
        className={cls.input}
        type="text"
        id={inputId}
        placeholder={"search..."}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
