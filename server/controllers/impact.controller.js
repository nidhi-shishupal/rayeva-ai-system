import ImpactReport from "../models/ImpactReport.js";
import { calculateImpact } from "../services/impact.service.js";

export const generateImpactReport = async (req, res) => {

    try {

        const { products, proposalId } = req.body;

        const impactData = await calculateImpact(products);

        const report = await ImpactReport.create({
            proposal: proposalId,
            ...impactData
        });

        res.json(report);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Impact report generation failed"
        });

    }

};

export const getImpactReports = async (req, res) => {
    try {

        const reports = await ImpactReport.find().sort({ createdAt: -1 });

        res.json(reports);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to fetch impact reports"
        });

    }
};