import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const [sessions, tasks, goals, notes] = await Promise.all([
    prisma.pomodoroSession.findMany({ where: { userId } }),
    prisma.studyTask.findMany({ where: { userId } }),
    prisma.studyGoal.findMany({ where: { userId } }),
    prisma.note.count({ where: { uploaderId: userId } }),
  ]);
  const focusMinutes = sessions.filter((s) => s.type === "focus" && s.completed).reduce((a, b) => a + b.duration, 0);
  const focusCount = sessions.filter((s) => s.type === "focus" && s.completed).length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const completedGoals = goals.filter((g) => g.completed).length;
  return NextResponse.json({ focusMinutes, focusCount, totalTasks: tasks.length, completedTasks, totalGoals: goals.length, completedGoals, notesUploaded: notes });
}
