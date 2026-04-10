import express, { Request, Response } from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT || 5000;
import userRoutes from "./routes/userRoutes.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from arbutus-machine!");
});

app.use("/api", userRoutes);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
