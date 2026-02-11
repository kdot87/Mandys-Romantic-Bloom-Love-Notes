
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateLoveNote = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a short, incredibly sweet, and poetic one-sentence love note for Mandy. She is described as 'the prettiest girl ever'. The note should be heartwarming, sincere, and under 20 words. Focus on her beauty, her smile, or how much she means to me.",
      config: {
        temperature: 0.9,
        topK: 40,
        topP: 0.95,
      },
    });
    return response.text || "Mandy, you are the most beautiful person I have ever known.";
  } catch (error) {
    console.error("Error generating love note:", error);
    return "Mandy, every moment with you is like a beautiful dream come true.";
  }
};
