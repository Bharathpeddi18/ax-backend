import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function testAI() {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: "Explain Node.js in two simple sentences."
    });

    console.log(response.text);
}

testAI().catch(console.error);