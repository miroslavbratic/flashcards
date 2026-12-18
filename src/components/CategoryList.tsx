import { Link } from "react-router-dom";
import { CATEGORIES, CATEGORY_LABELS, cardsInCategory } from "../data/flashcards.ts";
import type { Category } from "../data/flashcards.ts";

interface CategoryListProps {
  mode: "study" | "quiz";
}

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
  mode: "study" | "quiz";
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
