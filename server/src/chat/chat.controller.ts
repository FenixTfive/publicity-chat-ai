import { Controller, Post, Body, UseInterceptors, ClassSerializerInterceptor, SerializeOptions } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { ChatMessageDto } from './dto/chat-message.dto';
import { ChatResponseDto } from './dto/chat-response.dto';

@ApiTags('chat')
@Controller('api/chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiOperation({
    summary: 'Process conversational chat messages',
    description: 'Conversational assistant REST endpoint. Directs prompts and contextual history to the active LLM provider (Gemini, OpenAI, Claude).',
  })
  @ApiResponse({
    status: 200,
    description: 'AI response generated successfully.',
    type: ChatResponseDto,
  })
  @UseInterceptors(ClassSerializerInterceptor)
  @SerializeOptions({
    type: ChatResponseDto,
    excludeExtraneousValues: true,
  })
  async handleChatMessage(@Body() chatDto: ChatMessageDto): Promise<ChatResponseDto> {
    // The validation is handled globally in main.ts. 
    // Interceptor serializes according to ChatResponseDto layout.
    return this.chatService.processChatMessage(chatDto);
  }
}
