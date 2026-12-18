"use client";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    const data = await res.json();
    setLoading(false);
    if (data.resetUrl) setLink(data.resetUrl);
    else setLink("If the email exists, a reset link has been sent.");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-foreground mb-1">Reset password</h1>
        <p className="text-sm text-muted mb-6">Enter your email to get a reset link.</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Button className="w-full" disabled={loading}>{loading ? "Sending..." : "Send reset link"}</Button>
        </form>
        {link && <p className="text-sm mt-4 break-all">{link.startsWith("/") ? <Link href={link} className="text-accent">Open reset page</Link> : link}</p>}
      </Card>
    </div>
  );
}
