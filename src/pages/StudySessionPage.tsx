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

export function StudySessionPage() {
  const { category } = useParams();

  if (!isCategory(category)) {
    return <Navigate to="/study" replace />;
  }

  const cards = cardsInCategory(category);

  return (
    <section>
      <p className="eyebrow">Study mode</p>
      <h1>{CATEGORY_LABELS[category]}</h1>
      <p className="lede">
        {cards.length} cards selected. Study session UI comes next.
      </p>
      <p className="back-row">
        <Link to="/study">Back to categories</Link>
      </p>
    </section>
  );
}
