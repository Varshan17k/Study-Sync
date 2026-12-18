"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function GroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  useEffect(() => { load(); }, []);
  async function load() {
    const res = await fetch("/api/groups");
    setGroups(await res.json());
  }
  async function create() {
    await fetch("/api/groups", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, description, subject }) });
    setName(""); setDescription(""); setSubject("");
    load();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Study Groups</h1>
      <Card>
        <CardTitle>Create group</CardTitle>
        <div className="space-y-2 mt-3">
          <Input placeholder="Group name" value={name} onChange={(e) => setName(e.target.value)} />
          <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
          <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <Button onClick={create} disabled={!name}>Create</Button>
        </div>
      </Card>
      <div className="grid md:grid-cols-2 gap-4">
        {groups.map((g) => (
          <Card key={g.id}>
            <CardTitle className="text-base">{g.name}</CardTitle>
            <CardDescription>{g.subject?.name} · {g._count?.members} members</CardDescription>
            <p className="text-sm text-muted mt-2">{g.description}</p>
            <div className="mt-3"><Link href={`/groups/${g.id}`}><Button size="sm" variant="outline">Open</Button></Link></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
