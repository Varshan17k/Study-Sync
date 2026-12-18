import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const [partners, tasks, notifications, recentNotes] = await Promise.all([
    prisma.user.count({ where: { id: { not: userId } } }),
    prisma.studyTask.count({ where: { userId, status: "pending" } }),
    prisma.notification.count({ where: { userId, read: false } }),
    prisma.note.findMany({ take: 5, orderBy: { createdAt: "desc" }, select: { id: true, title: true } }),
  ]);
  return NextResponse.json({ partners, tasks, notifications, recentNotes });
}
