import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatMessageDto } from './dto/chat-message.dto';

@WebSocketGateway({
  cors: {
    origin: '*', // Allow all origins for dev simplicity
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(ChatGateway.name);

  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  /**
   * Listen to real-time message transmissions from users
   */
  @SubscribeMessage('messageToServer')

  async handleMessage(
    @MessageBody() payload: ChatMessageDto,
    @ConnectedSocket() client: Socket
  ) {
    this.logger.log(`Received WebSocket message from client ${client.id}`);
    
    try {
      // Trigger typing indicator on client side if necessary, or process immediately
      const result = await this.chatService.processChatMessage(payload);
      
      // Emit the response back to the specific client
      client.emit('messageToClient', result);
    } catch (error) {
      this.logger.error(`Error processing WebSocket event for ${client.id}`, error.stack);
      client.emit('errorToClient', {
        message: 'Could not process chat message. Please check server configurations.',
        timestamp: new Date().toISOString(),
      });
    }
  }
}
