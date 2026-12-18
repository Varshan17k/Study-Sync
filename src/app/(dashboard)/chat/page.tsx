"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ChatInboxPage() {
  const [convs, setConvs] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetch("/api/chat/conversations").then((r) => r.json()).then(setConvs);
    fetch("/api/partners").then((r) => r.json()).then(setUsers);
  }, []);

  async function startChat() {
    const u = users.find((x) => x.email === email);
    if (!u) { alert("User not found (must be registered)"); return; }
    const res = await fetch("/api/chat/conversations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ otherUserId: u.id }) });
    const conv = await res.json();
    window.location.href = `/chat/${conv.id}`;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Messages</h1>
      <Card>
        <CardTitle>Start a new chat</CardTitle>
        <div className="flex gap-2 mt-3">
          <Input placeholder="Partner email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button onClick={startChat}>Start</Button>
        </div>
      </Card>
      <div className="space-y-2">
        {convs.map((c) => (
          <Link key={c.id} href={`/chat/${c.id}`}>
            <Card className="hover:bg-background transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">{c.other?.name || c.other?.email}</CardTitle>
                  <CardDescription>{c.lastMessage || "No messages yet"}</CardDescription>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}