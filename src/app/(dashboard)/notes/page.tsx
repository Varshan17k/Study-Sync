"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotesPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [q, setQ] = useState("");
  useEffect(() => { fetchNotes(); }, []);
  async function fetchNotes() {
    const res = await fetch(`/api/notes?q=${encodeURIComponent(q)}`);
    setNotes(await res.json());
  }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Notes Library</h1>
        <Link href="/notes/upload"><Button>Upload note</Button></Link>
      </div>
      <div className="flex gap-2">
        <Input placeholder="Search notes..." value={q} onChange={(e) => setQ(e.target.value)} />
        <Button onClick={fetchNotes}>Search</Button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((n) => (
          <Card key={n.id}>
            <CardTitle className="text-base">{n.title}</CardTitle>
            <CardDescription>{n.subject?.name} · {n.department} · Sem {n.semester}</CardDescription>
            <p className="text-xs text-muted mt-2">by {n.uploader?.name || n.uploader?.email} · {n.downloads} downloads</p>
            <div className="mt-3">
              <Link href={`/notes/${n.id}`}><Button size="sm" variant="outline">View</Button></Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
