import { Link, Navigate, useParams } from "react-router-dom";
import { Flashcard } from "../components/Flashcard.tsx";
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
      <p className="lede">Click the card to flip it.</p>
      {cards[0] ? (
        <Flashcard spanish={cards[0].spanish} english={cards[0].english} />
      ) : (
        <p className="lede">This category has no cards yet.</p>
      )}
      <p className="back-row">
        <Link to="/study">Back to categories</Link>
      </p>
    </section>
  );
}
