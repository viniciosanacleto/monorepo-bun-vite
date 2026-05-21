import cors from "cors";
import express, { type Request, type Response } from "express";

import { errorMiddleware } from "./middlewares/error.middleware";
import { exampleRouter } from "./routes/example.routes";

export const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/example", exampleRouter);
app.use(errorMiddleware);

export default app;
