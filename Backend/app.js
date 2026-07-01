import express, { urlencoded } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import authRouter from "./API/routes/auth.routes.js";
import userRouter from "./API/routes/user.routes.js";
import bookRouter from "./API/routes/book.routes.js";
import borrowRouter from "./API/routes/borrow.routes.js";
import notificationRouter from "./API/routes/notification.routes.js";
import reportRouter from "./API/routes/report.routes.js";
import { db } from "./config/db.js";


dotenv.config();
db();

// Load .env first
dotenv.config();

// Then connect to MongoDB
// db();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// Serve uploaded images
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));


app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/books", bookRouter);
app.use("/api/borrows", borrowRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/reports", reportRouter);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: err.message,
  });
});

export default app;
