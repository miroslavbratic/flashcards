import { useState } from "react";

interface FlashcardProps {
  spanish: string;
  english: string;
  onFaceChange?: (showingEnglish: boolean) => void;
}

export function Flashcard({ spanish, english, onFaceChange }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  // Tell the parent which face is showing so Right and Wrong can wait for the answer.
  function toggleFace() {
    const showingEnglish = !flipped;
    setFlipped(showingEnglish);
    onFaceChange?.(showingEnglish);
  }

  return (
    <button
      type="button"
      className={flipped ? "flashcard is-flipped" : "flashcard"}
      onClick={toggleFace}
      aria-label={
        flipped
          ? `English translation: ${english}. Flip back to Spanish.`
          : `Spanish word: ${spanish}. Flip to show the English translation.`
      }
    >
      <span className="flashcard-inner">
        {/* Hide the face that is turned away so only the visible side is announced. */}
        <span className="flashcard-face flashcard-front" aria-hidden={flipped}>
          <span className="flashcard-label">Spanish</span>
          <span className="flashcard-word">{spanish}</span>
        </span>
        <span className="flashcard-face flashcard-back" aria-hidden={!flipped}>
          <span className="flashcard-label">English</span>
          <span className="flashcard-word">{english}</span>
        </span>
      </span>
    </button>
  );
}
