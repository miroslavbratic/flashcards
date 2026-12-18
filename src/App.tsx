import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppHeader } from "./components/AppHeader.tsx";
import { CategorySelectionPage } from "./pages/CategorySelectionPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { QuizSelectionPage } from "./pages/QuizSelectionPage.tsx";
import { QuizSessionPage } from "./pages/QuizSessionPage.tsx";
import { StatsPage } from "./pages/StatsPage.tsx";
import { StudySessionPage } from "./pages/StudySessionPage.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <AppHeader />
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/study" element={<CategorySelectionPage />} />
          <Route path="/study/:category" element={<StudySessionPage />} />
          <Route path="/quiz" element={<QuizSelectionPage />} />
          <Route path="/quiz/:category" element={<QuizSessionPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
