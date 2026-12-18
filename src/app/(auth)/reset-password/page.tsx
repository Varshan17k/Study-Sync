"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function ResetForm() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) setError(data.error || "Reset failed");
    else router.push("/login");
  }

  return (
    <Card className="w-full max-w-md">
      <h1 className="text-2xl font-bold text-foreground mb-1">Set new password</h1>
      {!token ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-muted">This link is missing a token. It may be expired or already used.</p>
          <Link href="/forgot-password" className="text-sm text-accent">Request a new link</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4 mt-4">
          <Input type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button className="w-full" disabled={loading}>{loading ? "Saving..." : "Reset password"}</Button>
        </form>
      )}
    </Card>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Suspense fallback={<div className="text-muted">Loading...</div>}>
        <ResetForm />
      </Suspense>
    </div>
  );
}