"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function GoalsPage() {
  const [goals, setGoals] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  useEffect(() => { load(); }, []);
  async function load() {
    const res = await fetch("/api/goals");
    setGoals(await res.json());
  }
  async function create() {
    await fetch("/api/goals", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, description, deadline }) });
    setTitle(""); setDescription(""); setDeadline("");
    load();
  }
  async function updateProgress(g: any, p: number) {
    await fetch(`/api/goals/${g.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ progress: p, completed: p >= 100 }) });
    load();
  }
  async function remove(id: string) {
    await fetch(`/api/goals/${id}`, { method: "DELETE" });
    load();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Academic Goals</h1>
      <Card>
        <CardTitle>Create goal</CardTitle>
        <div className="space-y-2 mt-3">
          <Input placeholder="Goal title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
          <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
          <Button onClick={create} disabled={!title}>Add goal</Button>
        </div>
      </Card>
      <div className="space-y-3">
        {goals.map((g) => (
          <Card key={g.id}>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">{g.title}</CardTitle>
                <CardDescription>{g.description} · {g.deadline ? new Date(g.deadline).toLocaleDateString() : "no deadline"}</CardDescription>
              </div>
              <Button size="sm" variant="destructive" onClick={() => remove(g.id)}>Delete</Button>
            </div>
            <div className="mt-3">
              <div className="flex items-center gap-3">
                <input type="range" min={0} max={100} value={g.progress} onChange={(e) => updateProgress(g, Number(e.target.value))} className="flex-1" />
                <span className="text-sm text-foreground w-12">{g.progress}%</span>
              </div>
              {g.completed && <p className="text-xs text-green-600 mt-1">Completed!</p>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
