import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import router from "./routes/index.js";
import { errorHandler } from "./middlewares/errormiddleware.js";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", router);

app.get("/", (req, res) => res.json({ status: 201, message: "Blog API" }));

app.use(errorHandler);

export default app;
