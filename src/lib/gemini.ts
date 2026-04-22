import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function solveSimpleDoubt(question: string, explanation?: string) {
  try {
    const prompt = `You are AskSpark AI, an expert eLearning assistant.
    A student has a doubt.
    
    Question: ${question}
    Explanation: ${explanation || "No additional explanation provided."}
    
    TASKS:
    1. Detect the subject (e.g., Mathematics, Physics, Chemistry, Programming, Biology, etc.).
    2. If the doubt is common or simple, provide a clear, step-by-step solution formatted as Markdown.
    3. If the doubt is very complex, advanced, or requires subjective grading, provide a brief helpful intuition first, then state that a verified teacher will provide the final deep explanation soon.
    
    FORMAT YOUR RESPONSE AS JSON:
    {
      "subject": "Detected Subject",
      "isSimple": boolean,
      "answer": "Your step-by-step answer or intuition here (Markdown)",
      "confidenceBoost": "A short encouraging sentence for the student"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text as string);
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return {
      subject: "General",
      isSimple: false,
      answer: "I'm having a bit of trouble thinking right now. A teacher will be with you shortly!",
      confidenceBoost: "Don't worry, your questions help you grow."
    };
  }
}
