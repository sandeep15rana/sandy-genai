import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Message } from '../store/mock.store';

@WebSocketGateway({ cors: { origin: [/localhost:\d+$/] } })
export class ChatGateway {
  @WebSocketServer()
  server!: Server;

  emitNewMessage(chatId: string, msg: Message) {
    this.server.to(`chat:${chatId}`).emit('message:new', { chatId, msg });
  }

  @SubscribeMessage('room:join')
  handleJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { chatId: string }
  ) {
    const room = `chat:${payload.chatId}`;
    client.join(room);
    return { ok: true, room };
  }
}
