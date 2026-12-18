import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rooms = await prisma.studyRoom.findMany({ include: { _count: { select: { participants: true } }, creator: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(rooms);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { name, description, subject, topic, objective, isPrivate } = await req.json();
  const room = await prisma.studyRoom.create({ data: { name, description, subject, topic, objective, creatorId: userId, isPrivate: !!isPrivate } });
  await prisma.studyRoomParticipant.create({ data: { roomId: room.id, userId } });
  return NextResponse.json(room);
}
