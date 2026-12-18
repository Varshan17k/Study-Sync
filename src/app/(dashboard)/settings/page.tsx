"use client";
import { useTheme } from "next-themes";
import { signOut } from "next-auth/react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      <Card>
        <CardTitle>Theme</CardTitle>
        <CardDescription>Choose light, dark, or system.</CardDescription>
        {mounted && (
          <div className="flex gap-2 mt-3">
            {["light", "dark", "system"].map((t) => (
              <Button key={t} variant={theme === t ? "default" : "outline"} onClick={() => setTheme(t)}>{t}</Button>
            ))}
          </div>
        )}
      </Card>
      <Card>
        <CardTitle>Account</CardTitle>
        <CardDescription>Sign out of your account.</CardDescription>
        <div className="mt-3">
          <Button variant="destructive" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</Button>
        </div>
      </Card>
    </div>
  );
}
