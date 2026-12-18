"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ChatThreadPage() {
  const params = useParams();
  const id = params.id as string;
  const [msgs, setMsgs] = useState<any[]>([]);
  const [text, setText] = useState("");
  const [me, setMe] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const res = await fetch(`/api/chat/messages?conversationId=${id}`);
      const data = await res.json();
      if (!cancelled) setMsgs(data);
    }
    fetch("/api/profile").then((r) => r.json()).then((u) => {
      if (cancelled) return;
      setMe(u.id);
      load();
      const t = setInterval(load, 3000);
      return () => clearInterval(t);
    });
    return () => { cancelled = true; };
  }, [id]);

  async function send() {
    if (!text.trim()) return;
    await fetch("/api/chat/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ conversationId: id, content: text }) });
    setText("");
    const res = await fetch(`/api/chat/messages?conversationId=${id}`);
    setMsgs(await res.json());
  }

  return (
    <div className="flex flex-col h-[70vh]">
      <Card className="flex-1 overflow-y-auto p-4 space-y-2">
        {msgs.map((m) => (
          <div key={m.id} className={`flex ${m.senderId === me ? "justify-end" : "justify-start"}`}>
            <div className={`rounded-lg px-3 py-2 text-sm max-w-xs ${m.senderId === me ? "bg-accent text-white" : "bg-surface border border-border text-foreground"}`}>
              {m.content}
            </div>
          </div>
        ))}
      </Card>
      <div className="flex gap-2 mt-3">
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." onKeyDown={(e) => e.key === "Enter" && send()} />
        <Button onClick={send}>Send</Button>
      </div>
    </div>
  );
}