import "./config/env.js";
import app from "./app.js";
import { db } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

// Connect to MongoDB
db();

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});