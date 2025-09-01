import { Module } from '@nestjs/common';
import { HealthController } from '../routes/health.controller';
import { ChatsController } from '../routes/chats.controller';
import { ChatGateway } from '../realtime/chat.gateway';
import { MockStore } from '../store/mock.store';

@Module({
  imports: [],
  controllers: [HealthController, ChatsController],
  providers: [ChatGateway, MockStore],
})
export class AppModule {}

