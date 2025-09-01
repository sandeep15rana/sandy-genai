import ChatSidebar from "@/components/ChatSidebar";
import ChatHeader from "@/components/ChatHeader";
import MessageList from "@/components/MessageList";
import MessageComposer from "@/components/MessageComposer";

export default function ChatThreadPage() {
  const messages = [
    { id: "1", me: false, text: "Hey! How are you?", at: "10:12" },
    { id: "2", me: true, text: "All good. You?", at: "10:13" },
    { id: "3", me: false, text: "Doing great. Let's catch up soon.", at: "10:14" },
  ];

  return (
    <div className="flex h-[100dvh]">
      <aside className="hidden md:block w-80 border-r">
        <ChatSidebar />
      </aside>
      <main className="flex-1 flex flex-col">
        <ChatHeader name="Aarav" status="online" />
        <MessageList messages={messages} />
        <MessageComposer onSend={(t)=>console.log("send", t)} />
      </main>
    </div>
  );
}
