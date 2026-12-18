import { Link } from "react-router-dom";

export function AppHeader() {
  return (
    <header className="app-header">
      <Link className="brand" to="/">
        Spanish Flashcards
      </Link>
    </header>
  );
}
