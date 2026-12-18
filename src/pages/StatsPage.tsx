import { Link } from "react-router-dom";

export function StatsPage() {
  return (
    <section>
      <p className="eyebrow">Progress</p>
      <h1>Statistics</h1>
      <p className="lede">
        Session totals will show up here after you study and take quizzes.
      </p>
      <p className="back-row">
        <Link to="/">Back to home</Link>
      </p>
    </section>
  );
}
