
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateCandidateSummary = async (candidateName: string, notes: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional 2-sentence recruitment summary for a candidate named ${candidateName} based on these notes: ${notes}. Focus on their strengths for a potential client submission.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating summary.";
  }
};

export const optimizeJobDescription = async (title: string, rawDesc: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Improve this job description for a ${title} position to make it more attractive to high-quality candidates: ${rawDesc}`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return rawDesc;
  }
};
