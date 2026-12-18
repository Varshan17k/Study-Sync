import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { type, duration, subject, completed } = await req.json();
  const s = await prisma.pomodoroSession.create({ data: { userId, type, duration, subject, completed: !!completed } });
  return NextResponse.json(s);
}
