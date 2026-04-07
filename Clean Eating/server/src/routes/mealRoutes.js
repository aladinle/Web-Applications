const express = require("express");
const { createMeal, deleteMeal, getMeals, updateMeal } = require("../controllers/mealController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.route("/").get(getMeals).post(createMeal);
router.route("/:id").put(updateMeal).delete(deleteMeal);

module.exports = router;
