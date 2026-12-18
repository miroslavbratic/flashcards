import { useState } from "react";

interface FlashcardProps {
  spanish: string;
  english: string;
}

export function Flashcard({ spanish, english }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={flipped ? "flashcard is-flipped" : "flashcard"}
      onClick={() => setFlipped((current) => !current)}
      aria-label={
        flipped
          ? `English translation: ${english}. Flip back to Spanish.`
          : `Spanish word: ${spanish}. Flip to show the English translation.`
      }
    >
      <span className="flashcard-inner">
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
