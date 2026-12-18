import { Navigate, useParams } from "react-router-dom";
import { PageSection } from "../components/PageSection.tsx";
import {
  CATEGORY_LABELS,
  cardsInCategory,
  isCategory,
} from "../data/flashcards.ts";

export function QuizSessionPage() {
  const { category } = useParams();

  // Unknown categories are not a quiz, so send the user back to the list.
  if (!isCategory(category)) {
    return <Navigate to="/quiz" replace />;
  }

  const cards = cardsInCategory(category);

  return (
    <PageSection
      eyebrow="Quiz mode"
      title={CATEGORY_LABELS[category]}
      lede={`${cards.length} cards selected. Quiz session UI comes next.`}
      backTo="/quiz"
      backLabel="Back to categories"
    />
  );
}
