import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ChatGateway } from '../realtime/chat.gateway';
import { ChatsService } from '../services/chats.service';
type Chat = { id: string; name: string; last?: string };
type Message = { id: string; chatId: string; from: string; text: string; at: string };

@Controller('chats')
export class ChatsController {
  constructor(private svc: ChatsService, private gateway: ChatGateway) {}

  @Get()
  listChats(): Promise<Chat[]> {
    return this.svc.listChats();
  }

  @Get(':id/messages')
  getMessages(@Param('id') id: string): Promise<Message[]> {
    return this.svc.listMessages(id);
  }

  @Post(':id/messages')
  postMessage(
    @Param('id') id: string,
    @Body() body: { from: string; text: string }
  ) {
    return this.svc.addMessage(id, body.from, body.text).then((msg) => {
      this.gateway.emitNewMessage(id, msg);
      return msg;
    });
  }
}
