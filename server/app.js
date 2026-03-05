import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import testRoutes from "./routes/test.routes.js";
import proposalRoutes from "./routes/proposal.routes.js";
import authRoutes from "./routes/auth.routes.js";
import impactRoutes from "./routes/impact.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import aiComparisonRoutes from "./routes/aiComparison.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", testRoutes);
app.use("/api", proposalRoutes);
app.use("/api", authRoutes);
app.use("/api/impact", impactRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai", aiComparisonRoutes);

app.get("/", (req, res) => {
    res.send("Rayeva AI System Running");
});

export default app;