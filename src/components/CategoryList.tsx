import { Link } from "react-router-dom";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  cardsInCategory,
} from "../data/flashcards.ts";
import type { Category, PracticeMode } from "../data/flashcards.ts";

interface CategoryListProps {
  mode: PracticeMode;
}

// List every category and link it to the study or quiz route for that mode.
export function CategoryList({ mode }: CategoryListProps) {
  return (
    <ul className="category-list">
      {CATEGORIES.map((category) => (
        <CategoryItem key={category} category={category} mode={mode} />
      ))}
    </ul>
  );
}

function CategoryItem({
  category,
  mode,
}: {
  category: Category;
  mode: PracticeMode;
}) {
  const count = cardsInCategory(category).length;

  return (
    <li>
      <Link className="category-card" to={`/${mode}/${category}`}>
        <h2>{CATEGORY_LABELS[category]}</h2>
        <p>
          {count} cards ready for {mode}
        </p>
      </Link>
    </li>
  );
}
