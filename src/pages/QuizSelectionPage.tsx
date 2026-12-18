import { Link } from "react-router-dom";
import { CategoryList } from "../components/CategoryList.tsx";

export function QuizSelectionPage() {
  return (
    <section>
      <p className="eyebrow">Quiz mode</p>
      <h1>Quiz category selection</h1>
      <p className="lede">Choose a category to quiz.</p>
      <CategoryList mode="quiz" />
      <p className="back-row">
        <Link to="/">Back to home</Link>
      </p>
    </section>
  );
}
