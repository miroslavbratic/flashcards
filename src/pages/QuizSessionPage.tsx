import { Link, Navigate, useParams } from "react-router-dom";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  cardsInCategory,
  type Category,
} from "../data/flashcards.ts";

function isCategory(value: string | undefined): value is Category {
  return CATEGORIES.includes(value as Category);
}

export function QuizSessionPage() {
  const { category } = useParams();

  if (!isCategory(category)) {
    return <Navigate to="/quiz" replace />;
  }

  const cards = cardsInCategory(category);

  return (
    <section>
      <p className="eyebrow">Quiz mode</p>
      <h1>{CATEGORY_LABELS[category]}</h1>
      <p className="lede">
        {cards.length} cards selected. Quiz session UI comes next.
      </p>
      <p className="back-row">
        <Link to="/quiz">Back to categories</Link>
      </p>
    </section>
  );
}
