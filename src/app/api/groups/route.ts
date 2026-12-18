import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const groups = await prisma.studyGroup.findMany({ include: { subject: true, _count: { select: { members: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(groups);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { name, description, subject, isPrivate } = await req.json();
  let subjectId: string | null = null;
  if (subject) {
    const s = await prisma.subject.upsert({ where: { name: subject }, create: { name: subject }, update: {} });
    subjectId = s.id;
  }
  const group = await prisma.studyGroup.create({ data: { name, description, subjectId, creatorId: userId, isPrivate: !!isPrivate } });
  await prisma.groupMember.create({ data: { groupId: group.id, userId, role: "admin" } });
  return NextResponse.json(group);
}
