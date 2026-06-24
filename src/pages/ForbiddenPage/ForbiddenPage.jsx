import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import cls from "./ForbiddenPage.module.css";

export function ForbiddenPage() {
  const location = useLocation();

  const { isAuth } = useAuth();
  const fromPage = location.state?.from ?? "/";

  if (isAuth) return <Navigate to={fromPage} replace />;

  return <h2 className={cls.title}>Pagi is forbidden</h2>;
}
