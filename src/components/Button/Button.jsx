import cls from "./Buttom.module.css";

export function Button(props) {
  return (
    <>
      <button
        className={`${cls.btn} ${props.isActive ? cls.active : ""}`}
        disabled={props.isDisabled}
        onClick={props.onClick}
      >
        {props.children}
      </button>
    </>
  );
}
