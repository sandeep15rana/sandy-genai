import ChatSidebar from "@/components/ChatSidebar";

export default function ChatsPage() {
  return (
    <div className="flex h-[100dvh]">
      <aside className="w-full md:w-80 border-r">
        <ChatSidebar />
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
