const MealLog = require("../models/MealLog");

const getInsights = async (req, res) => {
  const userId = req.user._id;
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const meals = await MealLog.find({
    user: userId,
    consumedAt: { $gte: sevenDaysAgo }
  }).sort({ consumedAt: 1 });

  const totals = meals.reduce(
    (accumulator, meal) => {
      accumulator.calories += meal.calories;
      accumulator.protein += meal.protein;
      accumulator.carbs += meal.carbs;
      accumulator.fats += meal.fats;
      accumulator.hydration += meal.hydration;
      return accumulator;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0, hydration: 0 }
  );

  const groupedByDay = meals.reduce((accumulator, meal) => {
    const label = meal.consumedAt.toISOString().slice(0, 10);

    if (!accumulator[label]) {
      accumulator[label] = { date: label, calories: 0, meals: 0, hydration: 0 };
    }

    accumulator[label].calories += meal.calories;
    accumulator[label].meals += 1;
    accumulator[label].hydration += meal.hydration;
    return accumulator;
  }, {});

  const mealTypeCounts = meals.reduce((accumulator, meal) => {
    accumulator[meal.mealType] = (accumulator[meal.mealType] || 0) + 1;
    return accumulator;
  }, {});

  const averageCalories = meals.length ? Math.round(totals.calories / meals.length) : 0;
  const activeDays = Object.keys(groupedByDay).length;
  const insights = [];

  if (averageCalories > 700) {
    insights.push("Recent meals are calorie dense. Consider balancing portions with more vegetables and lean protein.");
  } else if (averageCalories > 0) {
    insights.push("Your average logged meal stays in a moderate calorie range, which supports steady energy.");
  }

  if (totals.protein < meals.length * 20 && meals.length > 0) {
    insights.push("Protein intake looks light in recent logs. Add beans, Greek yogurt, eggs, tofu, or fish for recovery and satiety.");
  }

  if (totals.hydration < activeDays * 1500 && activeDays > 0) {
    insights.push("Hydration is trailing your meal logging. Try pairing each meal with one full glass of water.");
  }

  if (activeDays >= 5) {
    insights.push("Consistency is strong this week. Frequent tracking makes your trends more reliable.");
  } else if (meals.length > 0) {
    insights.push("Adding more daily logs will improve the quality of your dashboard trends and health insights.");
  }

  res.json({
    summary: {
      mealsLogged: meals.length,
      activeDays,
      averageCalories,
      totalCalories: totals.calories,
      totalProtein: totals.protein,
      totalCarbs: totals.carbs,
      totalFats: totals.fats,
      totalHydration: totals.hydration
    },
    caloriesByDay: Object.values(groupedByDay),
    mealTypeCounts,
    macroDistribution: [
      { label: "Protein", value: totals.protein },
      { label: "Carbs", value: totals.carbs },
      { label: "Fats", value: totals.fats }
    ],
    insights
  });
};

module.exports = { getInsights };
