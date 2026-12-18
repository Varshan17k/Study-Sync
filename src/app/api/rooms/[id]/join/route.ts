import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { id } = await params;
  await prisma.studyRoomParticipant.upsert({ where: { roomId_userId: { roomId: id, userId } }, create: { roomId: id, userId }, update: {} });
  return NextResponse.json({ ok: true });
}
