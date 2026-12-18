"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>({});
  useEffect(() => { fetch("/api/analytics").then((r) => r.json()).then(setData); }, []);
  const items = [
    { label: "Focus minutes", value: data.focusMinutes },
    { label: "Focus sessions", value: data.focusCount },
    { label: "Tasks completed", value: `${data.completedTasks ?? 0}/${data.totalTasks ?? 0}` },
    { label: "Goals completed", value: `${data.completedGoals ?? 0}/${data.totalGoals ?? 0}` },
    { label: "Notes uploaded", value: data.notesUploaded },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Productivity Analytics</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((it) => (
          <Card key={it.label}>
            <CardDescription>{it.label}</CardDescription>
            <CardTitle className="text-3xl">{it.value ?? 0}</CardTitle>
          </Card>
        ))}
      </div>
    </div>
  );
}
