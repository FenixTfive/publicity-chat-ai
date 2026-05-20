import { Injectable, Logger } from '@nestjs/common';
import OpenAI from 'openai';
import { LlmAdapter } from './llm.interface';

@Injectable()
export class OpenAIAdapter implements LlmAdapter {
  private readonly logger = new Logger(OpenAIAdapter.name);
  private openai: OpenAI | null = null;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      this.openai = new OpenAI({ apiKey });
    } else {
      this.logger.warn('OPENAI_API_KEY not configured. OpenAIAdapter will fail if called.');
    }
  }

  async generateResponse(
    systemPrompt: string,
    history: { sender: 'user' | 'bot'; text: string }[],
    message: string
  ): Promise<string> {
    if (!this.openai) {
      throw new Error('OpenAI API Key is not set in environments.');
    }

    try {
      const modelName = process.env.OPENAI_MODEL_NAME || 'gpt-4o-mini';

      // Build structured message array
      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        { role: 'system', content: systemPrompt },
        ...history.map((h) => ({
          role: h.sender === 'user' ? ('user' as const) : ('assistant' as const),
          content: h.text,
        })),
        { role: 'user', content: message },
      ];

      const response = await this.openai.chat.completions.create({
        model: modelName,
        messages,
      });

      return response.choices[0]?.message?.content || 'No response generated.';
    } catch (error) {
      this.logger.error('OpenAI generation failure', error.stack);
      throw error;
    }
  }
}
