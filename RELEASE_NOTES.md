% Release Notes

# Release Notes

## v0.4.1 — 2025-09-01

Docs: Added Postgres and Redis inspection commands to README.

- How to open `psql`, list tables, query conversations/messages
- Prisma Studio command for GUI browsing
- Redis note: not used yet; basic CLI checks included

## v0.4.0 — 2025-09-01

New: Database and Redis setup with Prisma scaffolding.

- Docker Compose for Postgres 15 and Redis 7 (`docker-compose.yml`)
- Prisma schema (`apps/api/prisma/schema.prisma`) and scripts
- `apps/api/.env.example` with `DATABASE_URL` and `REDIS_URL`
- Nest `PrismaService` scaffold for future repositories

## v0.3.0 — 2025-09-01

New: Web UI integrated with mock API (REST + Socket.IO) for live chat.

- Chats list fetched server-side from `GET /chats`
- Thread fetch + live updates via `socket.io-client` and `room:join`
- Sending messages calls `POST /chats/:id/messages` with optimistic UI

Snippet (`apps/web/components/ClientThread.tsx`):
```tsx
const onNew = (payload:{chatId:string; msg: Message}) => {
  if (payload.chatId !== chatId) return;
  setMessages(prev => [...prev, payload.msg]);
};
socket.on("message:new", onNew);
```

## v0.2.0 — 2025-09-01

New: Mock backend API scaffold (`apps/api`) using NestJS style with Fastify and Socket.IO.

- Endpoints: `GET /health`, `GET /chats`, `GET /chats/:id/messages`, `POST /chats/:id/messages`
- Realtime: Socket.IO gateway emits `message:new` to `chat:{id}` rooms
- In-memory store for chats/messages for quick prototyping

Code sample (`apps/api/src/routes/chats.controller.ts`):

```ts
@Post(':id/messages')
postMessage(@Param('id') id: string, @Body() body: { from: string; text: string }) {
  const msg = this.store.addMessage(id, body.from, body.text);
  this.gateway.emitNewMessage(id, msg);
  return msg;
}
```

## v0.1.0 — 2025-09-01

New: Initial web frontend scaffold (Next.js 14 + Tailwind) for WhatsApp‑style chat UI.

- Pages: `app/page.tsx`, `app/chats/page.tsx`, `app/chats/[id]/page.tsx`
- Components: `ChatSidebar`, `ChatHeader`, `MessageList`, `MessageComposer`
- Styling/Config: Tailwind (`tailwind.config.ts`, `postcss.config.js`), `globals.css`, `next.config.js`, TypeScript config
- Commands: from `apps/web` → `npm i` / `pnpm i`, then `npm run dev` / `pnpm dev`

Example snippet (`apps/web/components/MessageComposer.tsx`):

```tsx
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
      <button className="rounded-full bg-green-600 text-white px-4 py-2 text-sm" onClick={send}>Send</button>
    </div>
  );
}
```

Next planned step: integrate a mock backend API for chat lists and message send/receive.
## v0.4.2 — 2025-09-01

Docs/Script: Added architecture diagram text and PowerPoint generator.

- `docs/architecture-diagram.txt` contains the ASCII diagram
- `scripts/make-architecture-ppt.ps1` creates `docs/IndiaChat-Architecture.pptx`
- README includes usage instructions
