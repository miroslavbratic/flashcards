import { Link } from "react-router-dom";
import { CategoryList } from "../components/CategoryList.tsx";

export function CategorySelectionPage() {
  return (
    <section>
      <p className="eyebrow">Study mode</p>
      <h1>Category selection</h1>
      <p className="lede">Choose a category to study.</p>
      <CategoryList mode="study" />
      <p className="back-row">
        <Link to="/">Back to home</Link>
      </p>
    </section>
  );
}
