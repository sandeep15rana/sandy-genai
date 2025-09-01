import ChatSidebar from "@/components/ChatSidebar";
import { getApiUrl } from "@/lib/config";

export default async function ChatsPage() {
  const api = getApiUrl();
  const res = await fetch(`${api}/chats`, { cache: "no-store" });
  const chats = await res.json();
  return (
    <div className="flex h-[100dvh]">
      <aside className="w-full md:w-80 border-r">
        <ChatSidebar chats={chats} />
      </aside>
      <main className="hidden md:flex flex-1 items-center justify-center text-gray-500">
        <div className="text-center">
          <p className="text-lg font-medium">Select a chat to start messaging</p>
          <p className="text-sm">Your conversations will appear here.</p>
        </div>
      </main>
    </div>
  );
}
