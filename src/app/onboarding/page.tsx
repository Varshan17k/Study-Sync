"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Onboarding() {
  const router = useRouter();
  const [college, setCollege] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ college, department, year: year ? Number(year) : null, bio }) });
    setLoading(false);
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-lg">
        <h1 className="text-2xl font-bold text-foreground mb-1">Welcome to StudySync</h1>
        <p className="text-sm text-muted mb-6">Tell us about yourself</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input placeholder="College / University" value={college} onChange={(e) => setCollege(e.target.value)} />
          <Input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
          <Input placeholder="Current year" type="number" value={year} onChange={(e) => setYear(e.target.value)} />
          <Textarea placeholder="Short bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
          <Button className="w-full" disabled={loading}>{loading ? "Saving..." : "Continue"}</Button>
        </form>
      </Card>
    </div>
  );
}
