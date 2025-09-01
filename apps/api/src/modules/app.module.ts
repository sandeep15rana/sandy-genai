import { Module } from '@nestjs/common';
import { HealthController } from '../routes/health.controller';
import { ChatsController } from '../routes/chats.controller';
import { ChatGateway } from '../realtime/chat.gateway';
import { MockStore } from '../store/mock.store';
import { PrismaService } from '../prisma/prisma.service';
import { ChatsService } from '../services/chats.service';

@Module({
  imports: [],
  controllers: [HealthController, ChatsController],
  providers: [ChatGateway, MockStore, PrismaService, ChatsService],
})
export class AppModule {}
