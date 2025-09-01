import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MockStore } from '../store/mock.store';

type Chat = { id: string; name: string; last?: string };
type Message = { id: string; chatId: string; from: string; text: string; at: string };

@Injectable()
export class ChatsService {
  constructor(private prisma: PrismaService, private mock: MockStore) {}

  private get useDb() {
    return !!process.env.DATABASE_URL;
  }

  async listChats(): Promise<Chat[]> {
    if (!this.useDb) return this.mock.listChats();
    const convs = await this.prisma.conversation.findMany({
      include: { messages: { orderBy: { createdAt: 'desc' }, take: 1 } },
      orderBy: { createdAt: 'desc' },
    });
    return convs.map((c) => ({
      id: c.id,
      name: c.title ?? c.id,
      last: c.messages[0]?.body,
    }));
  }

  async listMessages(chatId: string): Promise<Message[]> {
    if (!this.useDb) return this.mock.listMessages(chatId);
    const msgs = await this.prisma.message.findMany({
      where: { conversationId: chatId },
      orderBy: { createdAt: 'asc' },
      include: { senderDevice: { include: { user: true } } },
    });
    return msgs.map((m) => ({
      id: m.id,
      chatId: m.conversationId,
      from: m.senderDevice.userId === undefined ? 'me' : (m.senderDevice.userId ? (m.senderDevice.userId) : 'me'),
      text: m.body,
      at: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));
  }

  private async ensureDeviceByFromLabel(label: string) {
    // Map labels to phones for demo
    const phone = label === 'me' ? '0000' : '1111';
    const user = await this.prisma.user.upsert({
      where: { phone },
      update: {},
      create: { phone },
    });
    const devId = `${user.id}-device`;
    const device = await this.prisma.device.upsert({
      where: { id: devId },
      update: {},
      create: { id: devId, userId: user.id, name: 'Web' },
    });
    return device.id;
  }

  async addMessage(chatId: string, from: string, text: string): Promise<Message> {
    if (!this.useDb) return this.mock.addMessage(chatId, from, text);
    const deviceId = await this.ensureDeviceByFromLabel(from);
    const msg = await this.prisma.message.create({
      data: {
        conversation: { connect: { id: chatId } },
        senderDevice: { connect: { id: deviceId } },
        body: text,
      },
    });
    return {
      id: msg.id,
      chatId: msg.conversationId,
      from,
      text: msg.body,
      at: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }
}

