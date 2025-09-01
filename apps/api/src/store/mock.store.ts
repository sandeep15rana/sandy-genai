export type Chat = { id: string; name: string; last?: string };
export type Message = { id: string; chatId: string; from: string; text: string; at: string };

export class MockStore {
  private chats: Chat[] = [
    { id: 'aarav', name: 'Aarav', last: 'Let’s meet at 5?' },
    { id: 'isha', name: 'Isha', last: 'Photo looks great!' },
  ];
  private messages: Record<string, Message[]> = {
    aarav: [
      { id: '1', chatId: 'aarav', from: 'aarav', text: 'Hey! How are you?', at: '10:12' },
      { id: '2', chatId: 'aarav', from: 'me', text: 'All good. You?', at: '10:13' },
    ],
  };

  listChats(): Chat[] {
    return this.chats;
  }

  listMessages(chatId: string): Message[] {
    return this.messages[chatId] || [];
  }

  addMessage(chatId: string, from: string, text: string): Message {
    const msg: Message = {
      id: Math.random().toString(36).slice(2),
      chatId,
      from,
      text,
      at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    this.messages[chatId] ||= [];
    this.messages[chatId].push(msg);
    return msg;
  }
}

