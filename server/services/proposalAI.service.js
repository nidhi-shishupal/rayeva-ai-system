import Proposal from "../models/proposal.model.js";
import { buildProposalPrompt } from "./ai/promptBuilder.js";
import { generateAI } from "./ai/llm.client.js";

export async function createProposalAI(data) {
    const prompt = buildProposalPrompt(data);
    const result = await generateAI(prompt);
    const parsed = JSON.parse(result);

    return parsed;
}