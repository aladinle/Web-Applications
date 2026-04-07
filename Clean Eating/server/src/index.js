require("dotenv").config();
require("express-async-errors");

const app = require("./app");
const connectDb = require("./config/db");
const seedRecipes = require("./utils/seedRecipes");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDb();
  await seedRecipes();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
