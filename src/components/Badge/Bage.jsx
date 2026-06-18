import cls from "./Bage.module.css";

export function Bage({ variant, children }) {
  return <div className={`${cls[variant]} ${cls.bage}`}>{children}</div>;
}
