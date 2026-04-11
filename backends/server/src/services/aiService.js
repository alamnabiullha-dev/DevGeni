const axios = require("axios");


exports.generateCode = async (prompt) => {
    try {
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content:
                            "You are DevGeni AI. You generate full-stack app code, file structure, backend + frontend, and explanations when needed.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                temperature: 0.7,
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json",
                },
            }
        );

        return (
            response.data?.choices?.[0]?.message?.content ||
            "No response from AI"
        );
    } catch (error) {
        console.error("AI Service Error:", error.message);
        return "AI generation failed";
    }
};