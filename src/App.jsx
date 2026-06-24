import "./App.css";

import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";

import { AuthProvider } from "./Auth/AuthProvider";
import { MainLayout } from "./components/MainLayout";
import { useAuth } from "./hooks/useAuth";
import AddQuestion from "./pages/AddQuestion";
import { EditQuestionPage } from "./pages/EditQuestionPage";
import { ForbiddenPage } from "./pages/ForbiddenPage/ForbiddenPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { QuestionPage } from "./pages/QuestionPage";

const ProtectedRoutes = () => {
  const { isAuth } = useAuth();
  const location = useLocation();

  return isAuth ? <Outlet /> : <Navigate state={{ from: location.pathname }} to={"/forbidden"} replace />;
};

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path={"/"} element={<HomePage />} />
              <Route path={"/forbidden"} element={<ForbiddenPage />} />

              <Route element={<ProtectedRoutes />}>
                <Route path={"/add-question"} element={<AddQuestion />} />
                <Route path={"/question/:id"} element={<QuestionPage />} />
              </Route>

              <Route path={"/edit-question/:id"} element={<EditQuestionPage />} />
              <Route path={"*"} element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
