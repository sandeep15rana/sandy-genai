"use client";
import { useState } from "react";

export default function MessageComposer({ onSend }:{ onSend:(t:string)=>void }) {
  const [text,setText]=useState("");
  const send = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };
  return (
    <div className="border-t p-3 flex items-center gap-2 bg-white">
      <input
        className="flex-1 rounded-full border px-4 py-2 text-sm focus:outline-none"
        placeholder="Type a message"
        value={text}
        onChange={e=>setText(e.target.value)}
        onKeyDown={e=>e.key==="Enter"&&send()}
      />
      <button className="rounded-full bg-green-600 text-white px-4 py-2 text-sm"
        onClick={send}>Send</button>
    </div>
  );
}
