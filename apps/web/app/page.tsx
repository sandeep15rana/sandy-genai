import Link from "next/link";

export default function Home() {
  return (
    <main className="h-[100dvh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold">IndiaChat Web</h1>
        <p className="text-gray-600">A simple, fast web chat experience.</p>
        <Link href="/chats" className="inline-block rounded-md bg-green-600 text-white px-4 py-2">
          Open Chats
        </Link>
      </div>
    </main>
  );
}
