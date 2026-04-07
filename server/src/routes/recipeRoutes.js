const express = require("express");
const { createRecipe, deleteRecipe, getRecipes, updateRecipe } = require("../controllers/recipeController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getRecipes);
router.post("/", protect, createRecipe);
router.put("/:id", protect, updateRecipe);
router.delete("/:id", protect, deleteRecipe);

module.exports = router;
