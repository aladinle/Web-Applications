const Recipe = require("../models/Recipe");

const normalizeList = (value) =>
  Array.isArray(value)
    ? value.filter(Boolean)
    : String(value || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

const getRecipes = async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.max(Number(req.query.limit) || 6, 1);
  const shouldPaginate = req.query.page || req.query.limit || req.query.paginate === "true";

  if (!shouldPaginate) {
    const recipes = await Recipe.find().populate("owner", "name email").sort({ createdAt: -1 });
    return res.json(recipes);
  }

  const totalRecipes = await Recipe.countDocuments();
  const totalPages = Math.max(Math.ceil(totalRecipes / limit), 1);
  const currentPage = Math.min(page, totalPages);
  const recipes = await Recipe.find()
    .populate("owner", "name email")
    .sort({ createdAt: -1 })
    .skip((currentPage - 1) * limit)
    .limit(limit);

  res.json({
    items: recipes,
    pagination: {
      page: currentPage,
      limit,
      totalItems: totalRecipes,
      totalPages,
      hasPreviousPage: currentPage > 1,
      hasNextPage: currentPage < totalPages
    }
  });
};

const createRecipe = async (req, res) => {
  const recipe = await Recipe.create({
    ...req.body,
    ingredients: normalizeList(req.body.ingredients),
    steps: normalizeList(req.body.steps),
    tags: normalizeList(req.body.tags),
    owner: req.user._id,
    isPublic: true
  });

  res.status(201).json(recipe);
};

const updateRecipe = async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  if (!recipe.owner || recipe.owner.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can only edit your own recipes" });
  }

  Object.assign(recipe, {
    ...req.body,
    ingredients: normalizeList(req.body.ingredients ?? recipe.ingredients),
    steps: normalizeList(req.body.steps ?? recipe.steps),
    tags: normalizeList(req.body.tags ?? recipe.tags)
  });

  const updatedRecipe = await recipe.save();
  res.json(updatedRecipe);
};

const deleteRecipe = async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  if (!recipe.owner || recipe.owner.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can only delete your own recipes" });
  }

  await recipe.deleteOne();
  res.json({ message: "Recipe deleted" });
};

module.exports = { getRecipes, createRecipe, updateRecipe, deleteRecipe };
