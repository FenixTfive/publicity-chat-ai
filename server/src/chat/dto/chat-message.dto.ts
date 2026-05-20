import { IsString, IsNotEmpty, IsArray, ValidateNested, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class HistoryMessageDto {
  @ApiProperty({
    description: 'The participant who sent this message in history',
    enum: ['user', 'bot'],
    example: 'user',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['user', 'bot'])
  sender: 'user' | 'bot';

  @ApiProperty({
    description: 'The text message content',
    example: 'Is the Times Square billboard available?',
  })
  @IsString()
  @IsNotEmpty()
  text: string;
}

export class ChatMessageDto {
  @ApiProperty({
    description: 'The user message to be answered by the assistant',
    example: 'Are there any promotions active in NY?',
  })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiProperty({
    description: 'The history logs of the current session to preserve context',
    type: [HistoryMessageDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HistoryMessageDto)
  history: HistoryMessageDto[];
}
