"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function UploadNotePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [topic, setTopic] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    const form = new FormData();
    form.append("file", file);
    form.append("title", title || file.name);
    form.append("description", description);
    form.append("subject", subject);
    form.append("department", department);
    form.append("semester", semester);
    form.append("topic", topic);
    form.append("tags", tags);
    const res = await fetch("/api/notes/upload", { method: "POST", body: form });
    setLoading(false);
    if (res.ok) router.push("/notes");
    else alert("Upload failed");
  }

  return (
    <Card className="max-w-2xl">
      <h1 className="text-xl font-bold text-foreground mb-4">Upload note</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="block w-full text-sm" required />
        <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
        <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <Input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <Input placeholder="Semester" type="number" value={semester} onChange={(e) => setSemester(e.target.value)} />
        <Input placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
        <Input placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
        <Button type="submit" disabled={loading || !file}>{loading ? "Uploading..." : "Upload"}</Button>
      </form>
    </Card>
  );
}
