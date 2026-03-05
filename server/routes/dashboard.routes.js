import express from "express";
import Proposal from "../models/proposal.model.js";
import ImpactReport from "../models/ImpactReport.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/stats", auth, async (req, res) => {

    const proposals = await Proposal.find({ user: req.user.id });
    const impacts = await ImpactReport.find();

    const totalProposals = proposals.length;

    const totalBudget = proposals.reduce((sum, p) => {

        const budget = Number(String(p.budget).replace(/[^0-9]/g, ""));

        return sum + budget;

    }, 0);

    const totalCarbonSaved = impacts.reduce((sum, i) => sum + (i.carbonAvoided || 0), 0);

    res.json({
        totalProposals,
        totalBudget,
        totalCarbonSaved
    });
});

export default router;