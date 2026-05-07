import { GoogleGenAI } from "@google/genai";
async function test() {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'reply with "ok"'
    });
    console.log("Response:", response.text);
  } catch (err) {
    console.error("Error:", err.message);
  }
}
test();
