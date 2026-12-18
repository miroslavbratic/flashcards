export const CATEGORIES = ["animals", "food", "verbs"] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  animals: "Animals",
  food: "Food",
  verbs: "Verbs",
};

export interface MultipleChoiceQuiz {
  type: "multiple-choice";
  options: [string, string, string, string];
}

export interface Flashcard {
  category: Category;
  spanish: string;
  english: string;
  quiz: MultipleChoiceQuiz;
}

export const flashcards: Flashcard[] = [
  {
    category: "animals",
    spanish: "el gato",
    english: "the cat",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the house", "the cat", "the bird"],
    },
  },
  {
    category: "animals",
    spanish: "el perro",
    english: "the dog",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the cat", "the fish", "the horse"],
    },
  },
  {
    category: "animals",
    spanish: "el pájaro",
    english: "the bird",
    quiz: {
      type: "multiple-choice",
      options: ["the cow", "the bird", "the mouse", "the pig"],
    },
  },
  {
    category: "animals",
    spanish: "el caballo",
    english: "the horse",
    quiz: {
      type: "multiple-choice",
      options: ["the sheep", "the water", "the horse", "the rabbit"],
    },
  },
  {
    category: "food",
    spanish: "la manzana",
    english: "the apple",
    quiz: {
      type: "multiple-choice",
      options: ["the apple", "the bread", "the milk", "the cheese"],
    },
  },
  {
    category: "food",
    spanish: "el pan",
    english: "the bread",
    quiz: {
      type: "multiple-choice",
      options: ["the rice", "the bread", "the egg", "the soup"],
    },
  },
  {
    category: "food",
    spanish: "el queso",
    english: "the cheese",
    quiz: {
      type: "multiple-choice",
      options: ["the fish", "the apple", "the cheese", "the water"],
    },
  },
  {
    category: "food",
    spanish: "la leche",
    english: "the milk",
    quiz: {
      type: "multiple-choice",
      options: ["the orange", "the salt", "the chicken", "the milk"],
    },
  },
  {
    category: "verbs",
    spanish: "hablar",
    english: "to speak",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to speak", "to live", "to run"],
    },
  },
  {
    category: "verbs",
    spanish: "comer",
    english: "to eat",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to drink", "to sleep", "to write"],
    },
  },
  {
    category: "verbs",
    spanish: "vivir",
    english: "to live",
    quiz: {
      type: "multiple-choice",
      options: ["to walk", "to read", "to live", "to open"],
    },
  },
  {
    category: "verbs",
    spanish: "correr",
    english: "to run",
    quiz: {
      type: "multiple-choice",
      options: ["to close", "to buy", "to see", "to run"],
    },
  },
];

export function cardsInCategory(category: Category): Flashcard[] {
  return flashcards.filter((card) => card.category === category);
}
