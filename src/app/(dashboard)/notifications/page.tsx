"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<any[]>([]);
  useEffect(() => { load(); }, []);
  async function load() {
    const res = await fetch("/api/notifications");
    setNotifs(await res.json());
  }
  async function markAll() {
    await fetch("/api/notifications/read", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
    load();
  }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
        <Button variant="outline" onClick={markAll}>Mark all read</Button>
      </div>
      <div className="space-y-2">
        {notifs.map((n) => (
          <Card key={n.id} className={n.read ? "opacity-60" : ""}>
            <CardTitle className="text-base">{n.title}</CardTitle>
            <CardDescription>{n.message}</CardDescription>
            <p className="text-xs text-muted mt-1">{new Date(n.createdAt).toLocaleString()}</p>
          </Card>
        ))}
        {notifs.length === 0 && <p className="text-muted">No notifications.</p>}
      </div>
    </div>
  );
}
