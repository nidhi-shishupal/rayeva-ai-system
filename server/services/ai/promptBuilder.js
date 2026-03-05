export function buildProposalPrompt(data) {
    return `
You are a professional B2B consultant.

Generate a business proposal in STRICT JSON format.

Return ONLY valid JSON.

Format:
{
  "executiveSummary": "",
  "problemStatement": "",
  "proposedSolution": "",
  "implementationPlan": "",
  "budgetBreakdown": "",
  "expectedOutcomes": "",
  "conclusion": ""
}

Client Details:
Company: ${data.companyName}
Industry: ${data.industry}
Problem: ${data.problem}
Budget: ${data.budget}
Timeline: ${data.timeline}
`;
}