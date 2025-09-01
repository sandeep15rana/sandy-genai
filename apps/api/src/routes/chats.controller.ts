import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MockStore, Message, Chat } from '../store/mock.store';
import { ChatGateway } from '../realtime/chat.gateway';

@Controller('chats')
export class ChatsController {
  constructor(private store: MockStore, private gateway: ChatGateway) {}

  @Get()
  listChats(): Chat[] {
    return this.store.listChats();
  }

  @Get(':id/messages')
  getMessages(@Param('id') id: string): Message[] {
    return this.store.listMessages(id);
  }

  @Post(':id/messages')
  postMessage(
    @Param('id') id: string,
    @Body() body: { from: string; text: string }
  ) {
    const msg = this.store.addMessage(id, body.from, body.text);
    this.gateway.emitNewMessage(id, msg);
    return msg;
  }
}

