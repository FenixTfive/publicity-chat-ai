import { Injectable, Logger } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { LlmAdapter } from './llm.interface';

@Injectable()
export class GeminiAdapter implements LlmAdapter {
  private readonly logger = new Logger(GeminiAdapter.name);
  private genAI: GoogleGenerativeAI | null = null;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
    } else {
      this.logger.warn('GEMINI_API_KEY not configured. GeminiAdapter will fail if called.');
    }
  }

  async generateResponse(
    systemPrompt: string,
    history: { sender: 'user' | 'bot'; text: string }[],
    message: string
  ): Promise<string> {
    if (!this.genAI) {
      throw new Error('Google Gemini API Key is not set in environments.');
    }

    try {
      const modelName = process.env.GEMINI_MODEL_NAME || 'gemini-1.5-flash';
      const model = this.genAI.getGenerativeModel({
        model: modelName,
        systemInstruction: systemPrompt,
      });

      // Map chat history to Gemini's expected Content format
      const formattedHistory = history.map((h) => {
        return {
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }],
        };
      });

      const chat = model.startChat({
        history: formattedHistory,
      });

      const result = await chat.sendMessage(message);
      const response = await result.response;
      return response.text();
    } catch (error) {
      this.logger.error('Gemini generation failure', error.stack);
      throw error;
    }
  }
}
