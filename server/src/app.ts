
import express from "express";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Routes


app.use("/api/users", userRoutes);
app.get("/", (_, res) => res.send("🚀 Express + TypeScript + MongoDB running"));

export default app;
