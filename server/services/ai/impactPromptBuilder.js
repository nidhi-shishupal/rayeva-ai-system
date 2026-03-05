export function buildImpactPrompt(proposal) {
    return `
Generate a detailed business impact analysis.

IMPORTANT:
- Return STRICT JSON
- No markdown
- No explanations outside JSON
- No empty values
- Fill every field with meaningful content

Structure:
{
  "projectedROI": number,
  "keyKPIs": {...},
  "revenueGrowthEstimate": {...},
  "riskAssessment": {...},
  "longTermImpact": {
      "establishedBrandPresence": "detailed explanation",
      "increasedCustomerLoyalty": "detailed explanation",
      "improvedCompetitivePositioning": "detailed explanation",
      "potentialForExpansionIntoNewMarkets": "detailed explanation"
}}

Based on the following proposal, generate an impact analysis report in JSON format with:

- projectedROI
- keyKPIs
- revenueGrowthEstimate
- riskAssessment
- longTermImpact

Proposal Details:
Company: ${proposal.companyName}
Industry: ${proposal.industry}
Problem: ${proposal.problem}
Budget: ${proposal.budget}
Timeline: ${proposal.timeline}

Proposal Content:
${JSON.stringify(proposal.proposalText)}

IMPORTANT:
Return ONLY valid JSON.
Follow this EXACT structure:

{
  "projectedROI": number,

  "keyKPIs": [
    {
      "name": string,
      "target": number,
      "unit": string
    }
  ],

  "revenueGrowthEstimate": {
    "shortTerm": number,
    "midTerm": number,
    "longTerm": number,
    "unit": "%"
  },

  "riskAssessment": {
    "marketRisk": string,
    "competitiveRisk": string,
    "operationalRisk": string,
    "financialRisk": string
  },

  "longTermImpact": {
    "establishedBrandPresence": string,
    "increasedCustomerLoyalty": string,
    "improvedCompetitivePositioning": string,
    "potentialForExpansionIntoNewMarkets": string
  }
}
`;
}