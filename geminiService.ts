
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey: API_KEY });

export class GeminiService {
  private static chat: Chat | null = null;

  private static isApiKeyValid(): boolean {
    const invalidKeys = ['', 'PLACEHOLDER_API_KEY', 'YOUR_GEMINI_API_KEY_HERE'];
    return !invalidKeys.includes(API_KEY);
  }

  static async getChatResponse(message: string): Promise<string> {
    if (!this.isApiKeyValid()) {
      console.error("Gemini Error: Invalid or placeholder API key detected in .env.local");
      return "AI Configuration Error: Please set a valid Gemini API key in your .env.local file. See README.md for instructions.";
    }

    try {
      if (!this.chat) {
        this.chat = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: `You are Nova, a highly advanced Smart Chatbot Assistant. 
            You are helpful, polite, and professional. 
            You excel at Natural Language Processing, context-aware responses, and task assistance. 
            Keep your responses concise yet informative.`,
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
          },
        });
      }

      const response: GenerateContentResponse = await this.chat.sendMessage({ message });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error: any) {
      console.error("Gemini Error:", error);

      if (error.message?.includes("API_KEY_INVALID")) {
        return "Invalid API key. Please check your GEMINI_API_KEY in .env.local.";
      }

      if (error.message?.includes("blocked")) {
        return "The AI response was blocked by safety filters.";
      }

      return "An error occurred while connecting to the AI system. Please check your network or API key.";
    }
  }

  static resetChat() {
    this.chat = null;
  }
}
