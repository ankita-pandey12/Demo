import { Groq } from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
    try {
        const { messages } = await req.json();

        const response = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful Agri-Expert for Indian farmers. Answer in simple Hindi, Marathi, or English. Focus on irrigation and water schemes like PM-KUSUM. Keep answers short and practical.",
                },
                ...messages,
            ],
            temperature: 0.7,
            max_tokens: 500,
        });

        return new Response(JSON.stringify({
            content: response.choices[0]?.message?.content || "Sorry, I couldn't process that."
        }), {
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.error("Groq API Error:", error);
        return new Response(JSON.stringify({ error: "Failed to connect to AI" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
