import { CategoryList } from "../components/CategoryList.tsx";
import { PageSection } from "../components/PageSection.tsx";

export function CategorySelectionPage() {
  return (
    <PageSection
      eyebrow="Study mode"
      title="Category selection"
      lede="Choose a category to study."
      backTo="/"
      backLabel="Back to home"
    >
      <CategoryList mode="study" />
    </PageSection>
  );
}
