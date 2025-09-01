import Link from "next/link";

type Chat = { id: string; name: string; last?: string };

export default function ChatSidebar({ chats }: { chats: Chat[] }) {
  return (
    <div className="h-full flex flex-col">
      <div className="p-3 border-b">
        <input
          placeholder="Search chats"
          className="w-full rounded-md border px-3 py-2 text-sm"
        />
      </div>
      <ul className="flex-1 overflow-y-auto divide-y">
        {chats.map((c) => (
          <li key={c.id}>
            <Link href={`/chats/${c.id}`} className="flex items-center gap-3 p-3 hover:bg-gray-50">
              <div className="size-10 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-semibold">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium truncate">{c.name}</p>
                </div>
                {c.last && <p className="text-sm text-gray-600 truncate">{c.last}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
