import express from "express";
import taskRoutes from "./routes/task.routes.js";

const app = express();

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("TaskForge API is running...");
});

app.use("/api/tasks", taskRoutes);

export default app;
