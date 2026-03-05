import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

export const calculateImpact = async (products = [], budget = 20000) => {

    // Convert budget safely to number
    const cleanBudget = Number(
        String(budget).replace(/[^0-9.]/g, "")
    ) || 20000;

    const productCount = Array.isArray(products) ? products.length : 0;

    let plasticSaved;
    let carbonAvoided;

    if (productCount === 0) {

        plasticSaved = Math.round(cleanBudget * 0.006);
        carbonAvoided = Math.round(cleanBudget * 0.003);

    } else {

        plasticSaved = productCount * 50;
        carbonAvoided = productCount * 20;

    }

    products.forEach(product => {

        const qty = product.quantity || 1;

        plasticSaved += 10 * qty;
        carbonAvoided += 5 * qty;

    });

    const prompt = `
You are an AI business and sustainability analyst.

Environmental Metrics:
Plastic Saved: ${plasticSaved} grams
Carbon Avoided: ${carbonAvoided} grams

Generate a BUSINESS + SUSTAINABILITY IMPACT REPORT.

Return STRICT JSON:

{
 "projectedROI": number,

 "keyKPIs": [
  {
   "name": "",
   "target": number
  }
 ],

 "revenueGrowthEstimate": {
  "shortTerm": number,
  "midTerm": number,
  "longTerm": number
 },

 "riskAssessment": {
  "marketRisk": "",
  "competitiveRisk": "",
  "operationalRisk": "",
  "financialRisk": ""
 },

 "longTermImpact": {
  "brandPresence": "",
  "customerLoyalty": "",
  "competitivePosition": "",
  "marketExpansion": ""
 },

 "localSourcingImpact": "",
 "impactStatement": ""
}
`;

    const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            { role: "user", content: prompt }
        ]
    });

    let aiResult;

    try {
        aiResult = JSON.parse(completion.choices[0].message.content);
    } catch {

        aiResult = {
            projectedROI: 25,

            keyKPIs: [
                { name: "Customer Acquisition", target: 20 },
                { name: "Operational Efficiency", target: 15 },
                { name: "Revenue Increase", target: 18 }
            ],

            revenueGrowthEstimate: {
                shortTerm: 10,
                midTerm: 18,
                longTerm: 30
            },

            riskAssessment: {
                marketRisk: "Moderate market adoption risk.",
                competitiveRisk: "Competitors may introduce similar solutions.",
                operationalRisk: "Implementation complexity could slow deployment.",
                financialRisk: "Initial investment required before ROI is realized."
            },

            longTermImpact: {
                brandPresence: "Stronger brand positioning through innovation.",
                customerLoyalty: "Improved customer retention through better services.",
                competitivePosition: "Differentiation from competitors through AI capabilities.",
                marketExpansion: "Potential to expand into new market segments."
            },

            localSourcingImpact:
                "Using sustainable sourcing and optimized logistics reduces transport emissions.",

            impactStatement:
                "This proposal contributes to lower environmental impact through optimized resource use."
        };

    }

    return {
        plasticSaved,
        carbonAvoided,
        ...aiResult
    };

};