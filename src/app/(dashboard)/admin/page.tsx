"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminPage() {
  const [data, setData] = useState<any>({});
  useEffect(() => { fetch("/api/admin").then((r) => r.json()).then(setData); }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card><CardDescription>Users</CardDescription><CardTitle className="text-3xl">{data.users?.length ?? 0}</CardTitle></Card>
        <Card><CardDescription>Notes</CardDescription><CardTitle className="text-3xl">{data.notes ?? 0}</CardTitle></Card>
        <Card><CardDescription>Groups</CardDescription><CardTitle className="text-3xl">{data.groups ?? 0}</CardTitle></Card>
      </div>
      <Card>
        <CardTitle>Users</CardTitle>
        <div className="mt-3 space-y-1">
          {data.users?.map((u: any) => (
            <div key={u.id} className="flex items-center justify-between text-sm border-b border-border py-2">
              <span className="text-foreground">{u.name || u.email}</span>
              <span className="text-muted">{u.role} · {new Date(u.createdAt).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
