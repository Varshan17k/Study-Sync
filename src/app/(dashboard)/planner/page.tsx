"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PlannerPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("medium");
  const [deadline, setDeadline] = useState("");
  useEffect(() => { load(); }, []);
  async function load() {
    const res = await fetch("/api/tasks");
    setTasks(await res.json());
  }
  async function create() {
    await fetch("/api/tasks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, description, subject, priority, deadline }) });
    setTitle(""); setDescription(""); setSubject(""); setDeadline("");
    load();
  }
  async function toggle(t: any) {
    await fetch(`/api/tasks/${t.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: t.status === "completed" ? "pending" : "completed" }) });
    load();
  }
  async function remove(id: string) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    load();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Study Planner</h1>
      <Card>
        <CardTitle>Create task</CardTitle>
        <div className="space-y-2 mt-3">
          <Input placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
          <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <div className="flex gap-2">
            <select className="h-10 rounded-lg border border-border bg-background px-3 text-sm" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
          </div>
          <Button onClick={create} disabled={!title}>Add task</Button>
        </div>
      </Card>
      <div className="space-y-2">
        {tasks.map((t) => (
          <Card key={t.id} className="flex items-center justify-between">
            <div>
              <p className={`font-medium ${t.status === "completed" ? "line-through text-muted" : "text-foreground"}`}>{t.title}</p>
              <p className="text-xs text-muted">{t.subject?.name} · {t.priority} · {t.deadline ? new Date(t.deadline).toLocaleDateString() : "no deadline"}</p>
            </div>
            <div className="flex gap-2">
              <Badge>{t.status}</Badge>
              <Button size="sm" variant="outline" onClick={() => toggle(t)}>{t.status === "completed" ? "Undo" : "Done"}</Button>
              <Button size="sm" variant="destructive" onClick={() => remove(t.id)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
