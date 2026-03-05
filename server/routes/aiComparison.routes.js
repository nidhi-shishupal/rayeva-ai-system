import express from "express";
import Groq from "groq-sdk";
import Proposal from "../models/proposal.model.js";

const router = express.Router();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

router.post("/compare", async (req, res) => {

    const { proposalA, proposalB } = req.body;

    const prompt = `
Compare these two business proposals.

Proposal A:
${JSON.stringify(proposalA)}

Proposal B:
${JSON.stringify(proposalB)}

Return a concise comparison including:

- ROI comparison
- Sustainability impact
- Risk comparison
- Final recommendation
`;

    const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }]
    });

    res.json({
        comparison: completion.choices[0].message.content
    });

});

export default router;