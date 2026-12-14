
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function main(prompt) {
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const response = await ai.models.generateContent({
               model: "gemini-3.5-flash-lite", 
                contents: prompt,
            });

            return response.text;

        } catch (error) {
            const message = `${error.message} ${error.cause || ""}`;

            const isTemporaryError =
                message.includes("503") ||
                message.includes("UNAVAILABLE");

            if (!isTemporaryError || attempt === maxAttempts) {
                throw error;
            }

            const delay = attempt * 2000;

            console.log(
                `Gemini temporarily unavailable. Retry ${attempt + 1}/${maxAttempts} in ${delay}ms`
            );

            await sleep(delay);
        }
    }
}

export default main;
