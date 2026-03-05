import OpenAI from "openai";
import Product from "../models/product.model.js";
import Proposal from "../models/proposal.model.js";
import AiLog from "../models/aiLog.model.js";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

function buildCatalog(products) {
    return products.map(p => ({
        id: p._id,
        name: p.name,
        price: p.price,
        tags: p.sustainable_tags,
        category: p.category
    }));
}

function validateProposal(aiData, dbProducts, budget) {
    const productMap = new Map(dbProducts.map(p => [String(p._id), p]));

    let recomputedTotal = 0;

    for (const item of aiData.items) {
        const product = productMap.get(item.product_id);
        if (!product) throw new Error("AI selected non-existing product");

        const line = product.price * item.quantity;
        recomputedTotal += line;
    }

    if (recomputedTotal > budget) throw new Error("Budget exceeded");

    return recomputedTotal;
}

export async function generateProposal(data) {
    const { company_name, budget, purpose, priorities } = data;

    const products = await Product.find();
    const catalog = buildCatalog(products);

    const prompt = `
You are a sustainable procurement planning engine.

STRICT RULES:
- Output MUST be valid JSON only
- Do NOT invent products
- Stay within budget

Company: ${company_name}
Purpose: ${purpose}
Budget: ${budget}
Priorities: ${priorities.join(", ")}

AVAILABLE PRODUCTS:
${JSON.stringify(catalog)}

OUTPUT FORMAT:
{
  "proposal_summary": "string",
  "items": [
    {
      "product_id": "string",
      "product_name": "string",
      "unit_price": number,
      "quantity": number,
      "line_total": number
    }
  ],
  "estimated_total": number
}
`;

    let aiResponse;
    let parsed;

    for (let attempt = 1; attempt <= 3; attempt++) {
        aiResponse = await client.chat.completions.create({
            model: "gpt-4.1-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2
        });

        const text = aiResponse.choices[0].message.content;

        try {
            parsed = JSON.parse(text);

            const total = validateProposal(parsed, products, budget);
            parsed.estimated_total = total;

            break;
        } catch (err) {
            if (attempt === 3) throw new Error("AI failed after retries");
        }
    }

    await AiLog.create({
        type: "proposal_generation",
        prompt,
        response: JSON.stringify(parsed)
    });

    const saved = await Proposal.create({
        company_name,
        budget,
        purpose,
        priorities,
        ...parsed
    });

    return saved;
}