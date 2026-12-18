"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RoomDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [room, setRoom] = useState<any>(null);
  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, [id]);
  async function load() {
    const res = await fetch(`/api/rooms/${id}`);
    setRoom(await res.json());
  }
  async function join() {
    await fetch(`/api/rooms/${id}/join`, { method: "POST" });
    load();
  }
  if (!room) return <div className="text-muted">Loading...</div>;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{room.name}</h1>
          <p className="text-sm text-muted">{room.subject} · {room.topic}</p>
        </div>
        <Button onClick={join}>Join room</Button>
      </div>
      <Card>
        <CardTitle>Participants ({room.participants?.length})</CardTitle>
        <div className="mt-3 flex flex-wrap gap-2">
          {room.participants?.map((p: any) => <span key={p.id} className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm">{p.user?.name}</span>)}
        </div>
        {room.objective && <p className="text-sm text-muted mt-3">Objective: {room.objective}</p>}
      </Card>
    </div>
  );
}
