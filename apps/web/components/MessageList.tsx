export default function MessageList({ messages }:{
  messages: {id:string; me:boolean; text:string; at:string}[];
}) {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-2">
      {messages.map(m => (
        <div key={m.id} className={`flex ${m.me ? "justify-end" : "justify-start"}`}>
          <div className={`max-w-[70%] rounded-2xl px-3 py-2 text-sm shadow
            ${m.me ? "bg-green-500 text-white rounded-br-sm" : "bg-white rounded-bl-sm"}`}>
            <p>{m.text}</p>
            <span className={`block text-[10px] mt-1 opacity-70 ${m.me ? "text-white" : "text-gray-500"}`}>{m.at}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
