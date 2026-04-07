const MealLog = require("../models/MealLog");
const Recipe = require("../models/Recipe");

const getMeals = async (req, res) => {
  const meals = await MealLog.find({ user: req.user._id })
    .populate("recipe", "title category")
    .sort({ consumedAt: -1 });

  res.json(meals);
};

const createMeal = async (req, res) => {
  const payload = { ...req.body, user: req.user._id };

  if (payload.recipe) {
    const recipe = await Recipe.findById(payload.recipe);

    if (!recipe) {
      return res.status(404).json({ message: "Linked recipe not found" });
    }

    payload.title = payload.title || recipe.title;
    payload.calories = payload.calories ?? recipe.nutrition.calories;
    payload.protein = payload.protein ?? recipe.nutrition.protein;
    payload.carbs = payload.carbs ?? recipe.nutrition.carbs;
    payload.fats = payload.fats ?? recipe.nutrition.fats;
  }

  const meal = await MealLog.create(payload);
  res.status(201).json(meal);
};

const updateMeal = async (req, res) => {
  const meal = await MealLog.findOne({ _id: req.params.id, user: req.user._id });

  if (!meal) {
    return res.status(404).json({ message: "Meal log not found" });
  }

  Object.assign(meal, req.body);
  const updatedMeal = await meal.save();

  res.json(updatedMeal);
};

const deleteMeal = async (req, res) => {
  const meal = await MealLog.findOne({ _id: req.params.id, user: req.user._id });

  if (!meal) {
    return res.status(404).json({ message: "Meal log not found" });
  }

  await meal.deleteOne();
  res.json({ message: "Meal log deleted" });
};

module.exports = { getMeals, createMeal, updateMeal, deleteMeal };
