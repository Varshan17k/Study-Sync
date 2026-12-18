import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="text-xl font-bold text-accent">StudySync</div>
        <div className="flex gap-3">
          <Link href="/login"><Button variant="ghost">Sign in</Button></Link>
          <Link href="/register"><Button>Get started</Button></Link>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Study smarter, together.</h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-10">
          StudySync connects students with compatible study partners, shares academic resources, and keeps you productive with Pomodoro, planning, and analytics.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register"><Button size="lg">Create free account</Button></Link>
          <Link href="/login"><Button size="lg" variant="outline">Sign in</Button></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-20 text-left">
          {[
            { t: "Smart Matching", d: "Find study partners by subjects, goals, and schedule." },
            { t: "Notes Library", d: "Upload, search, bookmark, and rate academic resources." },
            { t: "Productivity", d: "Pomodoro timer, planner, goals, and analytics." },
          ].map((f) => (
            <div key={f.t} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="font-semibold text-foreground mb-2">{f.t}</h3>
              <p className="text-sm text-muted">{f.d}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
