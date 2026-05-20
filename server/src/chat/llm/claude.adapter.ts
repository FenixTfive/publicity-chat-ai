import { Injectable, Logger } from '@nestjs/common';
import Anthropic from '@anthropic-ai/sdk';
import { LlmAdapter } from './llm.interface';

@Injectable()
export class ClaudeAdapter implements LlmAdapter {
  private readonly logger = new Logger(ClaudeAdapter.name);
  private anthropic: Anthropic | null = null;

  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (apiKey) {
      this.anthropic = new Anthropic({ apiKey });
    } else {
      this.logger.warn('ANTHROPIC_API_KEY not configured. ClaudeAdapter will fail if called.');
    }
  }

  async generateResponse(
    systemPrompt: string,
    history: { sender: 'user' | 'bot'; text: string }[],
    message: string
  ): Promise<string> {
    if (!this.anthropic) {
      throw new Error('Anthropic API Key is not set in environments.');
    }

    try {
      const modelName = process.env.CLAUDE_MODEL_NAME || 'claude-3-5-haiku-20241022';

      // Map history to Anthropic format (roles must alternate user/assistant)
      const messages: Anthropic.MessageParam[] = [
        ...history.map((h) => ({
          role: h.sender === 'user' ? ('user' as const) : ('assistant' as const),
          content: h.text,
        })),
        { role: 'user', content: message },
      ];

      const response = await this.anthropic.messages.create({
        model: modelName,
        max_tokens: 1024,
        system: systemPrompt,
        messages,
      });

      // Anthropic content block parsing
      const textBlock = response.content.find((block) => block.type === 'text');
      return textBlock && 'text' in textBlock ? textBlock.text : 'No response generated.';
    } catch (error) {
      this.logger.error('Claude generation failure', error.stack);
      throw error;
    }
  }
}
