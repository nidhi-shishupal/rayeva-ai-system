import express from "express";
import { generateAI } from "../services/ai/llm.client.js";

const router = express.Router();

router.get("/ai-test", async (req, res) => {
    try {
        const reply = await generateAI("Say hello in JSON format");
        res.send(reply);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

export default router;