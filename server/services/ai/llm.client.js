import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

export async function generateAI(prompt) {
    const completion = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            { role: "system", content: "Respond ONLY in valid JSON. No extra text." },
            { role: "user", content: prompt }
        ],
        temperature: 0.3
    });

    let content = completion.choices[0].message.content;

    // Extract JSON safely
    const firstBrace = content.indexOf("{");
    const lastBrace = content.lastIndexOf("}");

    if (firstBrace !== -1 && lastBrace !== -1) {
        content = content.substring(firstBrace, lastBrace + 1);
    }

    return content;
}