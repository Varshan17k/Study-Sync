import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const room = await prisma.studyRoom.findUnique({ where: { id }, include: { participants: { include: { user: { select: { id: true, name: true } } } }, creator: { select: { name: true } } } });
  if (!room) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(room);
}
