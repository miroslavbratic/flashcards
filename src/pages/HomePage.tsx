import { Link } from "react-router-dom";

const homeModes = [
  {
    to: "/study",
    color: "red",
    title: "Study Mode",
    detail: "Flip cards and mark what you know",
  },
  {
    to: "/quiz",
    color: "green",
    title: "Quiz Mode",
    detail: "Choose a category and test yourself",
  },
  {
    to: "/stats",
    color: "blue",
    title: "Stats Page",
    detail: "Review how many cards you have studied",
  },
] as const;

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
        {/* One colored link for each practice mode. */}
        {homeModes.map((mode) => (
          <Link
            key={mode.to}
            className={`mode-link mode-link--${mode.color}`}
            to={mode.to}
          >
            <span className="mode-title">{mode.title}</span>
            <span className="mode-detail">{mode.detail}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
