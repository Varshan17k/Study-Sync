"use client";
import { useState, useEffect, useRef } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PomodoroPage() {
  const [focus, setFocus] = useState(25);
  const [shortBreak, setShortBreak] = useState(5);
  const [longBreak, setLongBreak] = useState(15);
  const [mode, setMode] = useState<"focus" | "shortBreak" | "longBreak">("focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedFocus, setCompletedFocus] = useState(0);
  const [subject, setSubject] = useState("");
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            handleComplete();
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  function durationFor(m: typeof mode) {
    return m === "focus" ? focus : m === "shortBreak" ? shortBreak : longBreak;
  }
  function reset(m: typeof mode = mode) {
    setMode(m);
    setSeconds(durationFor(m) * 60);
    setRunning(false);
  }
  async function handleComplete() {
    await fetch("/api/pomodoro", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: mode, duration: durationFor(mode), subject, completed: true }) });
    if (mode === "focus") {
      const n = completedFocus + 1;
      setCompletedFocus(n);
      if (n % 4 === 0) reset("longBreak"); else reset("shortBreak");
    } else {
      reset("focus");
    }
  }
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Pomodoro Timer</h1>
      <Card className="text-center">
        <CardDescription className="uppercase tracking-widest">{mode === "focus" ? "Focus" : mode === "shortBreak" ? "Short break" : "Long break"}</CardDescription>
        <div className="text-6xl font-mono font-bold text-foreground my-6">{mm}:{ss}</div>
        <div className="flex justify-center gap-2">
          <Button onClick={() => setRunning((r) => !r)}>{running ? "Pause" : "Start"}</Button>
          <Button variant="outline" onClick={() => reset(mode)}>Reset</Button>
          <Button variant="outline" onClick={() => { setRunning(false); reset("focus"); }}>Skip</Button>
        </div>
        <p className="text-sm text-muted mt-4">Completed focus sessions: {completedFocus}</p>
      </Card>
      <Card>
        <CardTitle>Settings</CardTitle>
        <div className="grid grid-cols-3 gap-3 mt-3">
          <div><label className="text-xs text-muted">Focus (min)</label><Input type="number" value={focus} onChange={(e) => setFocus(Number(e.target.value))} /></div>
          <div><label className="text-xs text-muted">Short break</label><Input type="number" value={shortBreak} onChange={(e) => setShortBreak(Number(e.target.value))} /></div>
          <div><label className="text-xs text-muted">Long break</label><Input type="number" value={longBreak} onChange={(e) => setLongBreak(Number(e.target.value))} /></div>
        </div>
        <Input className="mt-3" placeholder="Subject (optional)" value={subject} onChange={(e) => setSubject(e.target.value)} />
      </Card>
    </div>
  );
}
