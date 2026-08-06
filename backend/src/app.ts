import express from "express";
import authRoutes from "../src/routes/authRoutes";
import chatRoutes from "../src/routes/chatRoutes";
import messageRoutes from "../src/routes/messageRoutes";
import userRoutes from "./routes/userRoutes";
import { clerkMiddleware } from "@clerk/express";
import { errorHandler } from "./middleware/errorHander";

const app = express();
app.use(clerkMiddleware());

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running ✅" });
});

app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/users", userRoutes);

app.use(errorHandler);
export default app;
