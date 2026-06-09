import { Button } from "../Button";
import cls from "./Header.module.css";
import ReactLogo from "../../assets/react.svg";
import { useNavigate } from "react-router-dom";

export function Header(props) {
  const navigate = useNavigate();
  return (
    <header className={cls.header}>
      <p onClick={() => navigate("/")}>
        <img src={ReactLogo} alt="react-logo" />
        <span>React Cards</span>
      </p>

      <div className={cls.headerButtons}>
        <Button isActive onClick={() => navigate("/add-question")}>
          Add
        </Button>
        <Button>Login</Button>
      </div>
    </header>
  );
}
