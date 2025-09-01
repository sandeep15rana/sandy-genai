import ChatSidebar from "@/components/ChatSidebar";
import ChatHeader from "@/components/ChatHeader";
import { getApiUrl, getWsUrl } from "@/lib/config";
import ClientThread from "@/components/ClientThread";

type Chat = { id: string; name: string; last?: string };
type Message = { id: string; chatId: string; from: string; text: string; at: string };

export default async function ChatThreadPage({ params }: { params: { id: string } }) {
  const api = getApiUrl();
  const ws = getWsUrl();
  const [chatsRes, msgsRes] = await Promise.all([
    fetch(`${api}/chats`, { cache: "no-store" }),
    fetch(`${api}/chats/${params.id}/messages`, { cache: "no-store" }),
  ]);
  const chats: Chat[] = await chatsRes.json();
  const messages: Message[] = await msgsRes.json();
  const chat = chats.find(c => c.id === params.id) || { id: params.id, name: params.id };

  return (
    <div className="flex h-[100dvh]">
      <aside className="hidden md:block w-80 border-r">
        <ChatSidebar chats={chats} />
      </aside>
      <main className="flex-1 flex flex-col">
        <ChatHeader name={chat.name} status="online" />
        <ClientThread chatId={params.id} apiUrl={api} wsUrl={ws} initialMessages={messages} />
      </main>
    </div>
  );
}
