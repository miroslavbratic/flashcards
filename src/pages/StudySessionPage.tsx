import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { Flashcard } from "../components/Flashcard.tsx";
import { PageSection } from "../components/PageSection.tsx";
import {
  CATEGORY_LABELS,
  cardsInCategory,
  isCategory,
  type Category,
  type VocabularyCard,
} from "../data/flashcards.ts";

export function StudySessionPage() {
  const { category } = useParams();

  // Unknown categories are not a deck, so send the user back to the list.
  if (!isCategory(category)) {
    return <Navigate to="/study" replace />;
  }

  return <StudyDeck key={category} category={category} />;
}

function StudyDeck({ category }: { category: Category }) {
  const cards = cardsInCategory(category);
  const [index, setIndex] = useState(0);
  const [answerVisible, setAnswerVisible] = useState(false);
  const [wrongCards, setWrongCards] = useState<VocabularyCard[]>([]);
  const card = cards[index];

  // Save a miss, then move to the next card with the Spanish side showing.
  function markCard(correct: boolean) {
    if (!card) {
      return;
    }

    if (!correct) {
      setWrongCards((current) => [...current, card]);
    }

    setAnswerVisible(false);
    setIndex((current) => current + 1);
  }

  if (cards.length === 0) {
    return (
      <PageSection
        eyebrow="Study mode"
        title={CATEGORY_LABELS[category]}
        lede="This category has no cards yet."
        backTo="/study"
        backLabel="Back to categories"
      />
    );
  }

  if (!card) {
    const missed = wrongCards.map((entry) => entry.spanish).join(", ");

    return (
      <PageSection
        eyebrow="Study mode"
        title={CATEGORY_LABELS[category]}
        lede="You reviewed every card in this category."
        backTo="/study"
        backLabel="Back to categories"
      >
        <p className="lede">
          {wrongCards.length === 0
            ? "You marked every card right."
            : `Marked wrong: ${missed}.`}
        </p>
      </PageSection>
    );
  }

  return (
    <PageSection
      eyebrow="Study mode"
      title={CATEGORY_LABELS[category]}
      lede="Click the card to flip it."
      backTo="/study"
      backLabel="Back to categories"
    >
      <p className="card-progress">
        Card {index + 1} of {cards.length}
      </p>
      <Flashcard
        key={`${card.category}-${card.spanish}`}
        spanish={card.spanish}
        english={card.english}
        onFaceChange={setAnswerVisible}
      />
      {answerVisible ? (
        <div className="mark-actions">
          <button
            type="button"
            className="mark-button mark-button--right"
            onClick={() => markCard(true)}
          >
            ✅ Right
          </button>
          <button
            type="button"
            className="mark-button mark-button--wrong"
            onClick={() => markCard(false)}
          >
            ❌ Wrong
          </button>
        </div>
      ) : null}
    </PageSection>
  );
}
