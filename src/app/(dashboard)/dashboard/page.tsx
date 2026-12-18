"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardPage() {
  const [data, setData] = useState<any>({});
  useEffect(() => {
    fetch("/api/dashboard").then((r) => r.json()).then(setData).catch(() => setData({}));
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardDescription>Recommended partners</CardDescription>
          <CardTitle className="text-3xl">{data.partners ?? 0}</CardTitle>
        </Card>
        <Card>
          <CardDescription>Pending tasks</CardDescription>
          <CardTitle className="text-3xl">{data.tasks ?? 0}</CardTitle>
        </Card>
        <Card>
          <CardDescription>Unread notifications</CardDescription>
          <CardTitle className="text-3xl">{data.notifications ?? 0}</CardTitle>
        </Card>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardTitle>Quick actions</CardTitle>
          <div className="flex flex-wrap gap-2 mt-3">
            <Link href="/pomodoro"><Button size="sm">Start Pomodoro</Button></Link>
            <Link href="/notes/upload"><Button size="sm" variant="outline">Upload note</Button></Link>
            <Link href="/partners"><Button size="sm" variant="outline">Find partners</Button></Link>
            <Link href="/planner"><Button size="sm" variant="outline">Add task</Button></Link>
          </div>
        </Card>
        <Card>
          <CardTitle>Recent notes</CardTitle>
          <div className="mt-3 space-y-2">
            {(data.recentNotes || []).map((n: any) => (
              <Link key={n.id} href={`/notes/${n.id}`} className="block text-sm text-accent hover:underline">{n.title}</Link>
            ))}
            {(!data.recentNotes || data.recentNotes.length === 0) && <p className="text-sm text-muted">No notes yet.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
