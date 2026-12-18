import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const tasks = await prisma.studyTask.findMany({ where: { userId }, include: { subject: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { title, description, subject, priority, deadline } = await req.json();
  let subjectId: string | null = null;
  if (subject) {
    const s = await prisma.subject.upsert({ where: { name: subject }, create: { name: subject }, update: {} });
    subjectId = s.id;
  }
  const t = await prisma.studyTask.create({ data: { userId, title, description, subjectId, priority: priority || "medium", deadline: deadline ? new Date(deadline) : null } });
  return NextResponse.json(t);
}
