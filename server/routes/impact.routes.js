import express from "express";
import {
    generateImpactReport,
    getImpactReports
} from "../controllers/impact.controller.js";

const router = express.Router();

router.post("/generate-impact", generateImpactReport);
router.get("/reports", getImpactReports);

export default router;