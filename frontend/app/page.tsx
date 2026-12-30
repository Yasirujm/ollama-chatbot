"use client"

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");

  async function handleSend(){
    const response = await fetch ("http://localhost:8000/chat",{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ message: input}),
    });
    const data = await response.json();
    setReply(data.reply);
    setInput("");
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Local Chatbot</h1>
      <p>Powered by Qwen3:8b running on my own GPU</p>

      <div className="mt-6 flex gap-2">
        <input className="flex-1 rounded border border-gray-600 bg-transparent p-2"
        placeholder="Type a Message..."
        value={input}
        onChange={(e) => setInput(e.target.value)} />

        <button className = "rounded bg-blue-600 px-4 py-2 text-white"
        onClick={handleSend}>
          Send
        </button>
      </div>

      <p className = "mt-4 whitespace-pre-wrap">{reply}</p>
    </main>
  );
}
