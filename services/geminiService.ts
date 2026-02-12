import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

const getAI = () => {
    if (!ai && process.env.API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}

export const translateText = async (text: string, targetLanguage: string = 'Hindi'): Promise<string> => {
  const client = getAI();
  if (!client) {
    console.warn("Gemini API Key missing. Returning mock translation.");
    return `[Mock Translation to ${targetLanguage}]: ${text.substring(0, 50)}...`;
  }

  try {
    const prompt = `Translate the following text into ${targetLanguage}. Keep the tone professional and empathetic suitable for a social work NGO.
    
    Text: "${text}"`;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Translation unavailable.";
  } catch (error) {
    console.error("Translation error:", error);
    return "Error fetching translation.";
  }
};