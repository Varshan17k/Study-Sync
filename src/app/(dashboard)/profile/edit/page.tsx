"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function EditProfilePage() {
  const router = useRouter();
  const [form, setForm] = useState<any>({});
  useEffect(() => {
    fetch("/api/profile").then((r) => r.json()).then((u) => setForm(u.profile || {}));
  }, []);
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/profile");
  }
  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));
  return (
    <Card className="max-w-2xl">
      <h1 className="text-xl font-bold text-foreground mb-4">Edit profile</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input placeholder="Full name" value={form.fullName || ""} onChange={(e) => set("fullName", e.target.value)} />
        <Input placeholder="College / University" value={form.college || ""} onChange={(e) => set("college", e.target.value)} />
        <Input placeholder="Department" value={form.department || ""} onChange={(e) => set("department", e.target.value)} />
        <Input placeholder="Degree" value={form.degree || ""} onChange={(e) => set("degree", e.target.value)} />
        <Input placeholder="Year" type="number" value={form.year || ""} onChange={(e) => set("year", Number(e.target.value))} />
        <Input placeholder="Semester" type="number" value={form.semester || ""} onChange={(e) => set("semester", Number(e.target.value))} />
        <Input placeholder="Language" value={form.language || ""} onChange={(e) => set("language", e.target.value)} />
        <Textarea placeholder="Bio" value={form.bio || ""} onChange={(e) => set("bio", e.target.value)} rows={3} />
        <Button type="submit">Save</Button>
      </form>
    </Card>
  );
}
