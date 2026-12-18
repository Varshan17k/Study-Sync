"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CommunityPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  useEffect(() => { load(); }, []);
  async function load() {
    const res = await fetch("/api/community");
    setPosts(await res.json());
  }
  async function create() {
    await fetch("/api/community", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, content, tags }) });
    setTitle(""); setContent(""); setTags("");
    load();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Community</h1>
      <Card>
        <CardTitle>Create post</CardTitle>
        <div className="space-y-2 mt-3">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} rows={3} />
          <Input placeholder="Tags" value={tags} onChange={(e) => setTags(e.target.value)} />
          <Button onClick={create} disabled={!title || !content}>Post</Button>
        </div>
      </Card>
      <div className="space-y-3">
        {posts.map((p) => (
          <Card key={p.id}>
            <Link href={`/community/${p.id}`}><CardTitle className="text-base hover:text-accent">{p.title}</CardTitle></Link>
            <CardDescription>by {p.author?.name || p.author?.email} · {p._count?.comments} comments</CardDescription>
            <p className="text-sm text-foreground mt-2 line-clamp-2">{p.content}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
