"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function GroupDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [group, setGroup] = useState<any>(null);
  const [text, setText] = useState("");
  useEffect(() => { load(); const t = setInterval(load, 4000); return () => clearInterval(t); }, [id]);
  async function load() {
    const res = await fetch(`/api/groups/${id}`);
    setGroup(await res.json());
  }
  async function join() {
    await fetch(`/api/groups/${id}/join`, { method: "POST" });
    load();
  }
  async function send() {
    if (!text.trim()) return;
    await fetch(`/api/groups/${id}/messages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: text }) });
    setText("");
    load();
  }
  if (!group) return <div className="text-muted">Loading...</div>;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{group.name}</h1>
          <p className="text-sm text-muted">{group.description}</p>
        </div>
        <Button variant="outline" onClick={join}>Join</Button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardTitle>Discussion</CardTitle>
          <div className="h-64 overflow-y-auto space-y-2 mt-3 border border-border rounded-lg p-3">
            {group.messages?.map((m: any) => (
              <div key={m.id}><span className="font-medium text-accent text-sm">{m.user?.name}: </span><span className="text-sm text-foreground">{m.content}</span></div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message..." onKeyDown={(e) => e.key === "Enter" && send()} />
            <Button onClick={send}>Send</Button>
          </div>
        </Card>
        <Card>
          <CardTitle>Members</CardTitle>
          <div className="mt-3 space-y-1">
            {group.members?.map((m: any) => (
              <p key={m.id} className="text-sm text-foreground">{m.user?.name || m.user?.email} <span className="text-xs text-muted">({m.role})</span></p>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
