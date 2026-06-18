import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "./components/MainLayout";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { QuestionPage } from "./pages/QuestionPage";
import { AddQuestion } from "./pages/AddQuestion";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path={"/"} element={<HomePage />} />
            <Route path={"/forbidden"} element={<div>Forbidden page</div>} />
            <Route path={"/add-question"} element={<AddQuestion />} />
            <Route path={"/question/:id"} element={<QuestionPage />} />
            <Route path={"*"} element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
