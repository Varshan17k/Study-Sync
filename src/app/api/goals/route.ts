import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const goals = await prisma.studyGoal.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(goals);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { title, description, deadline, progress } = await req.json();
  const g = await prisma.studyGoal.create({ data: { userId, title, description, deadline: deadline ? new Date(deadline) : null, progress: progress || 0 } });
  return NextResponse.json(g);
}
