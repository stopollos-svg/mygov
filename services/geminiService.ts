
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, UserProfile } from "../types";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private getEnrichedPrompt(profile: UserProfile | null) {
    if (!profile) return SYSTEM_PROMPT;
    
    return `${SYSTEM_PROMPT}

## CURRENT USER CONTEXT (LOGGED IN OFFICER)
- **Job Title:** ${profile.jobTitle}
- **Salary Scale:** ${profile.salaryScale}
- **Cadre:** ${profile.cadre}
- **Immediate Supervisor:** ${profile.supervisor}

Always tailor your advice (leave days, promotion requirements, etc.) specifically to this Officer's Scale (${profile.salaryScale}).`;
  }

  async chat(messages: ChatMessage[], profile: UserProfile | null = null) {
    try {
      const history = messages.slice(0, -1).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const lastMessage = messages[messages.length - 1].text;

      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: history.concat([{ role: 'user', parts: [{ text: lastMessage }] }]),
        config: {
          systemInstruction: this.getEnrichedPrompt(profile),
          temperature: 0.7,
        },
      });

      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }

  async streamChat(messages: ChatMessage[], onChunk: (text: string) => void, profile: UserProfile | null = null) {
    try {
      const history = messages.slice(0, -1).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const lastMessage = messages[messages.length - 1].text;

      const responseStream = await this.ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: history.concat([{ role: 'user', parts: [{ text: lastMessage }] }]),
        config: {
          systemInstruction: this.getEnrichedPrompt(profile),
          temperature: 0.7,
        },
      });

      for await (const chunk of responseStream) {
        onChunk(chunk.text);
      }
    } catch (error) {
      console.error("Gemini API Streaming Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
