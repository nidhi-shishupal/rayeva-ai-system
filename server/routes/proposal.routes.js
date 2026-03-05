import express from "express";
import PDFDocument from "pdfkit";
import Proposal from "../models/proposal.model.js";
import { createProposalAI } from "../services/proposalAI.service.js";
import { calculateImpact } from "../services/impact.service.js";
import auth from "../middleware/auth.js";
import ImpactReport from "../models/ImpactReport.js";

const router = express.Router();

router.post("/proposal", auth, async (req, res) => {
    try {

        const proposalText = await createProposalAI(req.body);

        const newProposal = await Proposal.create({
            user: req.user.id,
            companyName: req.body.companyName,
            industry: req.body.industry,
            budget: req.body.budget,
            timeline: req.body.timeline,
            proposalText: proposalText,
            status: "completed"
        });

        const products = Array.isArray(proposalText.items)
            ? proposalText.items
            : [];

        try {

            const impactData = await calculateImpact(products, req.body.budget);

            await ImpactReport.create({
                proposal: newProposal._id,
                ...impactData
            });

        } catch (impactError) {

            console.error("Impact generation failed:", impactError);

        }

        res.json({
            success: true,
            proposal: newProposal
        });

    } catch (error) {
        console.error("Proposal generation error:", error);
        res.status(500).json({ error: error.message });
    }
});

router.post("/impact-report/:id", auth, async (req, res) => {
    try {

        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: "Proposal not found" });
        }

        const products = Array.isArray(proposal.proposalText?.items)
            ? proposal.proposalText.items
            : [];

        const impactReport = await calculateImpact(products, proposal.budget);

        const savedReport = await ImpactReport.create({
            proposal: proposal._id,
            ...impactReport
        });

        res.json({
            success: true,
            impactReport: savedReport
        });

    } catch (error) {

        console.error("Impact generation error:", error);

        res.status(500).json({
            error: "Impact generation failed"
        });

    }
});

router.get("/proposal", auth, async (req, res) => {
    try {

        const proposals = await Proposal
            .find({ user: req.user.id })
            .sort({ createdAt: -1 });

        res.json(proposals);

    } catch (error) {
        console.error("Proposal generation error:", error);
        res.status(500).json({ error: error.message });
    }
});

router.get("/proposal/:id", auth, async (req, res) => {
    try {
        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {
            return res.status(404).json({ message: "Proposal not found" });
        }

        res.json(proposal);

    } catch (error) {
        console.error("Proposal generation error:", error);
        res.status(500).json({ error: error.message });
    }
});

router.get("/proposal/:id/pdf", async (req, res) => {
    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
        return res.status(404).json({ message: "Proposal not found" });
    }

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    doc.pipe(res);

    doc.fontSize(20).text("Business Proposal", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Company: ${proposal.companyName}`);
    doc.text(`Industry: ${proposal.industry}`);
    doc.text(`Budget: ${proposal.budget}`);
    doc.moveDown();

    doc.text(JSON.stringify(proposal.proposalText, null, 2));

    const impact = await ImpactReport.findOne({ proposal: proposal._id });

    if (impact) {
        doc.moveDown();
        doc.fontSize(14).text("Environmental Impact");
        doc.text(`Plastic Saved: ${impact.plasticSaved} g`);
        doc.text(`Carbon Avoided: ${impact.carbonAvoided} g`);
        doc.text(impact.impactStatement);
    }

    doc.end();
});

router.delete("/proposal/:id", auth, async (req, res) => {
    try {
        const deleted = await Proposal.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Proposal not found" });
        }

        res.json({ success: true, message: "Proposal deleted" });

    } catch (error) {
        console.error("Proposal generation error:", error);
        res.status(500).json({ error: error.message });
    }
});

router.put("/proposal/:id", auth, async (req, res) => {
    try {
        const updated = await Proposal.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Proposal not found" });
        }

        res.json({ success: true, proposal: updated });

    } catch (error) {
        console.error("Proposal generation error:", error);
        res.status(500).json({ error: error.message });
    }
});

export default router;