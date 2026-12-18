"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    fetch("/api/profile").then((r) => r.json()).then(setUser);
  }, []);
  if (!user) return <div className="text-muted">Loading...</div>;
  const p = user.profile;
  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center text-accent text-2xl font-bold">
            {(user.name || user.email || "?").charAt(0).toUpperCase()}
          </div>
          <div>
            <CardTitle>{user.name || "Unnamed"}</CardTitle>
            <CardDescription>{user.email}</CardDescription>
            <p className="text-sm text-muted mt-1">{p?.bio}</p>
          </div>
          <div className="ml-auto">
            <Link href="/profile/edit"><Button variant="outline">Edit profile</Button></Link>
          </div>
        </div>
      </Card>
      <Card>
        <CardTitle>Academic info</CardTitle>
        <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
          <div><span className="text-muted">College:</span> {p?.college || "—"}</div>
          <div><span className="text-muted">Department:</span> {p?.department || "—"}</div>
          <div><span className="text-muted">Degree:</span> {p?.degree || "—"}</div>
          <div><span className="text-muted">Year:</span> {p?.year || "—"}</div>
          <div><span className="text-muted">Semester:</span> {p?.semester || "—"}</div>
          <div><span className="text-muted">Language:</span> {p?.language || "—"}</div>
        </div>
      </Card>
    </div>
  );
}
