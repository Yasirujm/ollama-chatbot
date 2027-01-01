"use client"

import { useState } from "react";
type Message = {role: "user" | "assistant"; content: string};

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSend(e: React.FormEvent){
    e.preventDefault();
    const text = input.trim();
    if(!text || loading) return;

    const newMessages: Message[] = [...messages, {role: "user", content:text}];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError("");

    try{
      const response = await fetch ("http://localhost:8000/chat",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({messages: newMessages}),
      });

      const data = await response.json();

      if(!response.ok){
        setError(data.detail);
        return;
      }
      setMessages((prev) => [...prev, {role: "assistant", content: data.reply}]);
    } catch {
      setError("Cannot reach the backend. Check whether it is running.")
    } finally {
      setLoading(false);
    } 
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Local Chatbot</h1>
      <p>Powered by Qwen3:8b running on my own GPU</p>

      <div className="mt-6 flex flex-col gap-3">
        {messages.map((msg, index) => (
          <div key={index} className={ msg.role === "user" ? "self-end max-w-[80%] rounded-2xl bg-blue-600 px-4 py-2 text-white"
          : "self-start max-w-[80%] rounded-2xl bg-zinc-800 px-4 py-2 whitespace-pre-wrap"}>
            {msg.content}
          </div>
        ))} 

        {loading && <div className="self-start text-gray-500">Thinking...</div>}
      </div>

      {error && <p className="mt-4 text-red-500">{error}</p>}

      <form onSubmit={handleSend} className="mt-6 flex gap-2">

        <input className="flex-1 rounded border border-gray-600 bg-transparent p-2" placeholder="Type a message..."  value={input}
        onChange={(e) => setInput(e.target.value)} />

        <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50" disabled={loading}>
          Send
        </button>

      </form>
    </main>
  );
}
