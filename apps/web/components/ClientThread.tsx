"use client";
import { useEffect, useMemo, useState } from "react";
import { io, Socket } from "socket.io-client";
import MessageList from "./MessageList";
import MessageComposer from "./MessageComposer";

type Message = { id: string; chatId: string; from: string; text: string; at: string };

export default function ClientThread({
  chatId,
  apiUrl,
  wsUrl,
  initialMessages,
}: {
  chatId: string;
  apiUrl: string;
  wsUrl: string;
  initialMessages: Message[];
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  // Setup socket connection
  const socket: Socket | null = useMemo(() => {
    try {
      const s = io(wsUrl, { transports: ["websocket"], withCredentials: true });
      return s;
    } catch {
      return null;
    }
  }, [wsUrl]);

  useEffect(() => {
    if (!socket) return;
    socket.emit("room:join", { chatId });
    const onNew = (payload: { chatId: string; msg: Message }) => {
      if (payload.chatId !== chatId) return;
      setMessages((prev) => [...prev, payload.msg]);
    };
    socket.on("message:new", onNew);
    return () => {
      socket.off("message:new", onNew);
      socket.disconnect();
    };
  }, [socket, chatId]);

  const uiMessages = messages.map((m) => ({
    id: m.id,
    me: m.from === "me",
    text: m.text,
    at: m.at,
  }));

  const send = async (text: string) => {
    // optimistic local echo
    const temp: Message = {
      id: `tmp_${Date.now()}`,
      chatId,
      from: "me",
      text,
      at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, temp]);
    try {
      const res = await fetch(`${apiUrl}/chats/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from: "me", text }),
      });
      const saved = (await res.json()) as Message;
      // reconcile temp if needed
      setMessages((prev) => prev.map((m) => (m.id === temp.id ? saved : m)));
    } catch {
      // rollback on failure
      setMessages((prev) => prev.filter((m) => m.id !== temp.id));
    }
  };

  return (
    <>
      <MessageList messages={uiMessages} />
      <MessageComposer onSend={send} />
    </>
  );
}

