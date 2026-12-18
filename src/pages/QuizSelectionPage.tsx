import { CategoryList } from "../components/CategoryList.tsx";
import { PageSection } from "../components/PageSection.tsx";

export function QuizSelectionPage() {
  return (
    <PageSection
      eyebrow="Quiz mode"
      title="Quiz category selection"
      lede="Choose a category to quiz."
      backTo="/"
      backLabel="Back to home"
    >
      <CategoryList mode="quiz" />
    </PageSection>
  );
}
