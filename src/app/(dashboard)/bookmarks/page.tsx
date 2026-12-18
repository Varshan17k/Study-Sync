"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BookmarksPage() {
  const [notes, setNotes] = useState<any[]>([]);
  useEffect(() => { fetch("/api/bookmarks").then((r) => r.json()).then(setNotes); }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Bookmarks</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((n) => (
          <Card key={n.id}>
            <CardTitle className="text-base">{n.title}</CardTitle>
            <CardDescription>{n.subject?.name}</CardDescription>
            <div className="mt-3"><Link href={`/notes/${n.id}`}><Button size="sm" variant="outline">View</Button></Link></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
