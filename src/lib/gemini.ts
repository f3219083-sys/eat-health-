import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, MealType, FoodAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function analyzeFood(
  imageBuffer: string, // base64
  profile: UserProfile,
  mealType: MealType
): Promise<FoodAnalysis> {
  const prompt = `
    Analyze this food image for a ${profile.age}-year-old whose goal is "${profile.goalDescription}".
    The meal type is ${mealType}.
    
    Determine if this food is suitable for their goal and meal type.
    Provide a rating from 1 to 10.
    If it's not ideal, suggest a specific healthier alternative.
    Also provide a rough estimate of calories and macros (protein, carbs, fat).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: imageBuffer,
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          foodName: { type: Type.STRING },
          isGood: { type: Type.BOOLEAN },
          rating: { type: Type.NUMBER },
          reasoning: { type: Type.STRING },
          suggestion: { type: Type.STRING },
          caloriesEstimate: { type: Type.STRING },
          macrosEstimate: {
            type: Type.OBJECT,
            properties: {
              protein: { type: Type.STRING },
              carbs: { type: Type.STRING },
              fat: { type: Type.STRING },
            },
            required: ["protein", "carbs", "fat"],
          },
        },
        required: ["foodName", "isGood", "rating", "reasoning", "suggestion"],
      },
    },
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text);
}
