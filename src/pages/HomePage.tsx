import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <section className="home">
      <p className="eyebrow">Learn Spanish vocabulary</p>
      <h1>Welcome</h1>
      <p className="lede">
        Study flashcards, quiz yourself, and check how you are doing. Pick a
        mode to get started.
      </p>
      <nav className="home-nav" aria-label="Study modes">
        <Link className="mode-link mode-link--red" to="/study">
          <span className="mode-title">Study Mode</span>
          <span className="mode-detail">Flip cards and mark what you know</span>
        </Link>
        <Link className="mode-link mode-link--green" to="/quiz">
          <span className="mode-title">Quiz Mode</span>
          <span className="mode-detail">Choose a category and test yourself</span>
        </Link>
        <Link className="mode-link mode-link--blue" to="/stats">
          <span className="mode-title">Stats Page</span>
          <span className="mode-detail">Review how many cards you have studied</span>
        </Link>
      </nav>
    </section>
  );
}
