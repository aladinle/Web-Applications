const Recipe = require("../models/Recipe");

const defaultRecipes = [
  {
    title: "Avocado Power Toast",
    description: "Whole grain toast with avocado, cherry tomatoes, and hemp seeds.",
    category: "Breakfast",
    prepTime: 10,
    servings: 1,
    ingredients: [
      "2 slices whole grain bread",
      "1 avocado",
      "1/2 cup cherry tomatoes",
      "1 tbsp hemp seeds",
      "Pinch of sea salt"
    ],
    steps: [
      "Toast the bread.",
      "Mash avocado and spread evenly.",
      "Top with tomatoes, hemp seeds, and salt."
    ],
    nutrition: { calories: 340, protein: 10, carbs: 31, fats: 19, fiber: 12 },
    tags: ["High Fiber", "Quick", "Plant Based"],
    isPublic: true
  },
  {
    title: "Mediterranean Quinoa Bowl",
    description: "A balanced lunch bowl with quinoa, chickpeas, vegetables, and lemon tahini.",
    category: "Lunch",
    prepTime: 25,
    servings: 2,
    ingredients: [
      "1 cup cooked quinoa",
      "1 cup chickpeas",
      "1 cucumber",
      "1 cup tomatoes",
      "2 tbsp tahini",
      "1 lemon"
    ],
    steps: [
      "Assemble quinoa, chickpeas, and chopped vegetables.",
      "Whisk tahini with lemon juice and water.",
      "Drizzle dressing over the bowl."
    ],
    nutrition: { calories: 460, protein: 18, carbs: 52, fats: 18, fiber: 11 },
    tags: ["Meal Prep", "Protein Rich"],
    isPublic: true
  },
  {
    title: "Salmon Greens Plate",
    description: "Oven baked salmon with steamed broccoli and sweet potato.",
    category: "Dinner",
    prepTime: 35,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "1 sweet potato",
      "2 cups broccoli",
      "1 tbsp olive oil",
      "Lemon wedges"
    ],
    steps: [
      "Bake salmon and sweet potato until tender.",
      "Steam broccoli.",
      "Plate with olive oil and lemon."
    ],
    nutrition: { calories: 520, protein: 37, carbs: 34, fats: 24, fiber: 8 },
    tags: ["Omega 3", "Balanced"],
    isPublic: true
  }
];

const seedRecipes = async () => {
  const recipeCount = await Recipe.countDocuments();

  if (recipeCount === 0) {
    await Recipe.insertMany(defaultRecipes);
    console.log("Seeded public recipes");
  }
};

module.exports = seedRecipes;
