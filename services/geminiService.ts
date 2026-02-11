
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates an AI summary of a person's likely life story based on minimal facts.
 */
export async function getAncestorStory(name: string, birthYear: number, location: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, engaging 2-sentence historical narrative for a person named ${name}, born in ${birthYear} in ${location}. Focus on typical historical context of that era.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Historical details are being researched for this ancestor.";
  }
}

/**
 * Suggests potential records for a user based on their family tree context.
 */
export async function suggestRecords(context: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Given the family tree context: "${context}", list 3 specific historical record types (like "Ellis Island Ship Manifests") that would be most helpful to research next. Return as JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Record Suggestions Error:", error);
    return ["General Census Records", "Birth Certificates", "Immigration Records"];
  }
}
