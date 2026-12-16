import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
configDotenv();
import { mainRouter } from "./routers/mainRouter.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", mainRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, (err) => {
  console.log(`Running on PORT: ${PORT}`);
  if (err) throw err;
});
