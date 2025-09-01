import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Message } from '../store/mock.store';

@WebSocketGateway({ cors: { origin: [/localhost:\d+$/] } })
export class ChatGateway {
  @WebSocketServer()
  server!: Server;

  emitNewMessage(chatId: string, msg: Message) {
    this.server.to(`chat:${chatId}`).emit('message:new', { chatId, msg });
  }

  @SubscribeMessage('room:join')
  handleJoin(@MessageBody() payload: { chatId: string }) {
    const room = `chat:${payload.chatId}`;
    // Note: Nest socket handling will place the client in a room on the gateway instance.
    // In a full impl, we would use the connected client to join. This is a placeholder.
    return { ok: true, room };
  }
}

