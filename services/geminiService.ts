
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePrankMessages = async (theme: string, count: number): Promise<string[]> => {
  const prompt = `Generate ${count} short, funny, and slightly annoying prank text messages based on the theme: "${theme}". The messages should be like something you'd send to a friend to mess with them. Make them creative and varied.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            messages: {
              type: Type.ARRAY,
              description: `An array of exactly ${count} prank message strings.`,
              items: {
                type: Type.STRING,
                description: "A single prank text message.",
              },
            },
          },
          required: ["messages"],
        },
      },
    });

    const jsonString = response.text;
    const parsed = JSON.parse(jsonString);
    
    if (parsed && Array.isArray(parsed.messages)) {
        return parsed.messages;
    } else {
        throw new Error("Invalid response format from AI.");
    }
  } catch (error) {
    console.error("Error generating prank messages:", error);
    throw new Error("Failed to generate messages from AI. Check your API key and prompt.");
  }
};
