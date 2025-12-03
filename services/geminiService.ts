import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// We keep a singleton instance or recreate as needed. 
// For a simple chat, a fresh connection per session is fine, 
// but here we will export a function to get a response.

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for Ingrid Aszkenasy's portfolio website. 
Ingrid Aszkenasy is a multidisciplinary designer and art director based in Berlin.
Her work focuses on minimalist aesthetics, typography, and sustainable digital design.

Tone of voice: Elegant, professional, concise, slightly enigmatic but helpful. 
Do not be overly enthusiastic. Maintain a "high-end gallery" persona.

If asked about her contact, provide: contact@ingridaszkenasy.com.
If asked about her availability, say she is currently open for select commissions in Q4.
If asked about specific projects, mention "The Void Installation (2023)" and "Type & Texture (2024)".
`;

let chatSession: Chat | null = null;

export const getGeminiResponse = async (userMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm sorry, I cannot connect to the server right now (Missing API Key).";
    }

    const ai = new GoogleGenAI({ apiKey });

    // Initialize chat if not exists
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response: GenerateContentResponse = await chatSession.sendMessage({
      message: userMessage,
    });

    return response.text || "I remain silent.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Please try again later.";
  }
};