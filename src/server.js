import app from "./app.js";
import { sequelize } from "./models/index.js";
import dotenv from "dotenv";
dotenv.config();

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    // sync models (alter:true in dev; use migrations in prod)
    await sequelize.sync({ alter: true });
    console.log("Models synchronized");

    const port = process.env.port;
    app.listen(port, () => {
      console.log(`Server is listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Unable to start server:", err);
    process.exit(1);
  }
};

start();
