import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const group = await prisma.studyGroup.findUnique({ where: { id }, include: { subject: true, members: { include: { user: { select: { id: true, name: true, email: true } } } }, messages: { include: { user: { select: { name: true } } }, orderBy: { createdAt: "asc" }, take: 100 } } });
  if (!group) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(group);
}
