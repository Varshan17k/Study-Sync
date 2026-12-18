"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function NoteDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [note, setNote] = useState<any>(null);
  const [comment, setComment] = useState("");
  useEffect(() => { load(); }, [id]);
  async function load() {
    const res = await fetch(`/api/notes/${id}`);
    setNote(await res.json());
  }
  async function bookmark() {
    await fetch(`/api/notes/${id}/bookmark`, { method: "POST" });
    load();
  }
  async function rate(r: number) {
    await fetch(`/api/notes/${id}/rating`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rating: r }) });
    load();
  }
  async function download() {
    await fetch(`/api/notes/${id}/download`, { method: "POST" });
    window.open(note.fileUrl, "_blank");
    load();
  }
  async function addComment() {
    if (!comment.trim()) return;
    await fetch(`/api/notes/${id}/comment`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: comment }) });
    setComment("");
    load();
  }
  if (!note) return <div className="text-muted">Loading...</div>;
  const avgRating = note.ratings?.length ? (note.ratings.reduce((a: any, b: any) => a + b.rating, 0) / note.ratings.length).toFixed(1) : "—";
  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardTitle>{note.title}</CardTitle>
        <CardDescription>{note.subject?.name} · {note.department} · Sem {note.semester} · {note.topic}</CardDescription>
        <p className="text-sm text-foreground mt-3">{note.description}</p>
        <p className="text-xs text-muted mt-2">by {note.uploader?.name || note.uploader?.email} · {note.downloads} downloads · rating {avgRating}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          <Button onClick={download}>Download / View</Button>
          <Button variant="outline" onClick={bookmark}>Bookmark</Button>
          {[1,2,3,4,5].map((r) => <Button key={r} size="sm" variant="ghost" onClick={() => rate(r)}>{r}★</Button>)}
        </div>
        {note.tags && <div className="mt-3 flex flex-wrap gap-1">{note.tags.split(",").map((t: string) => <Badge key={t}>{t.trim()}</Badge>)}</div>}
      </Card>
      <Card>
        <CardTitle>Comments</CardTitle>
        <div className="space-y-2 mt-3">
          {note.comments?.map((c: any) => (
            <div key={c.id} className="border border-border rounded-lg p-3">
              <p className="text-sm text-foreground">{c.content}</p>
              <p className="text-xs text-muted mt-1">— {c.user?.name}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <Textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={2} placeholder="Add a comment" />
          <Button onClick={addComment}>Post</Button>
        </div>
      </Card>
    </div>
  );
}
