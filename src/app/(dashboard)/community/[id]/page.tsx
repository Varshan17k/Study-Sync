"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function CommunityPostPage() {
  const params = useParams();
  const id = params.id as string;
  const [post, setPost] = useState<any>(null);
  const [comment, setComment] = useState("");
  useEffect(() => { load(); }, [id]);
  async function load() {
    const res = await fetch(`/api/community/${id}`);
    setPost(await res.json());
  }
  async function addComment() {
    if (!comment.trim()) return;
    await fetch(`/api/community/${id}/comment`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: comment }) });
    setComment("");
    load();
  }
  if (!post) return <div className="text-muted">Loading...</div>;
  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardTitle>{post.title}</CardTitle>
        <CardDescription>by {post.author?.name || post.author?.email}</CardDescription>
        <p className="text-sm text-foreground mt-3 whitespace-pre-wrap">{post.content}</p>
      </Card>
      <Card>
        <CardTitle>Comments</CardTitle>
        <div className="space-y-2 mt-3">
          {post.comments?.map((c: any) => (
            <div key={c.id} className="border border-border rounded-lg p-3">
              <p className="text-sm text-foreground">{c.content}</p>
              <p className="text-xs text-muted mt-1">— {c.author?.name}</p>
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
