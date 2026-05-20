import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';
import { ChatController } from './chat.controller';
import { InventoryModule } from '../inventory/inventory.module';
import { GeminiAdapter } from './llm/gemini.adapter';
import { OpenAIAdapter } from './llm/openai.adapter';
import { ClaudeAdapter } from './llm/claude.adapter';

@Module({
  imports: [InventoryModule],
  providers: [
    ChatService,
    ChatGateway,
    GeminiAdapter,
    OpenAIAdapter,
    ClaudeAdapter,
  ],
  controllers: [ChatController],
})
export class ChatModule {}
