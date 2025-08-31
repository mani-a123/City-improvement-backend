// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import issueRoutes from "./routes/issueRoutes.js";
import voteRoutes from "./routes/voteRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/issues", issueRoutes);
app.use("/votes", voteRoutes);
app.use("/stats", statsRoutes);
// Health check
app.get("/", (req, res) => {
    res.send("✅ City Reporter API is running");
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
