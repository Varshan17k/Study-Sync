import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const sessions = await prisma.pomodoroSession.findMany({ where: { userId }, orderBy: { startedAt: "desc" }, take: 50 });
  const totalMinutes = sessions.filter((s) => s.type === "focus" && s.completed).reduce((a, b) => a + b.duration, 0);
  const focusCount = sessions.filter((s) => s.type === "focus" && s.completed).length;
  return NextResponse.json({ sessions, totalMinutes, focusCount });
}
