import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { InventoryModule } from './inventory/inventory.module';
import { ChatModule } from './chat/chat.module';
import { LoggingMiddleware } from './common/middleware/logging.middleware';

@Module({
  imports: [InventoryModule, ChatModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggingMiddleware)
      .forRoutes('*'); // Intercept and log all endpoints
  }
}
