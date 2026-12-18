"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  useEffect(() => { load(); }, []);
  async function load() {
    const res = await fetch("/api/rooms");
    setRooms(await res.json());
  }
  async function create() {
    await fetch("/api/rooms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, subject, topic }) });
    setName(""); setSubject(""); setTopic("");
    load();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Study Rooms</h1>
      <Card>
        <CardTitle>Create room</CardTitle>
        <div className="space-y-2 mt-3">
          <Input placeholder="Room name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <Input placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
          <Button onClick={create} disabled={!name}>Create</Button>
        </div>
      </Card>
      <div className="grid md:grid-cols-2 gap-4">
        {rooms.map((r) => (
          <Card key={r.id}>
            <CardTitle className="text-base">{r.name}</CardTitle>
            <CardDescription>{r.subject} · {r.topic} · {r._count?.participants} participants</CardDescription>
            <div className="mt-3"><Link href={`/rooms/${r.id}`}><Button size="sm" variant="outline">Join</Button></Link></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
