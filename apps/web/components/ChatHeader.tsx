import Link from "next/link";

export default function ChatHeader({ name, status }: { name: string; status?: string }) {
  return (
    <header className="h-14 border-b px-4 flex items-center gap-3">
      <Link href="/chats" className="md:hidden text-gray-600">←</Link>
      <div className="size-8 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-semibold">
        {name.charAt(0)}
      </div>
      <div>
        <div className="font-medium leading-tight">{name}</div>
        {status && <div className="text-xs text-gray-500 leading-tight">{status}</div>}
      </div>
      <div className="ml-auto flex items-center gap-2 text-gray-500">
        <button className="rounded-md px-2 py-1 hover:bg-gray-50">Search</button>
        <button className="rounded-md px-2 py-1 hover:bg-gray-50">More</button>
      </div>
    </header>
  );
}
