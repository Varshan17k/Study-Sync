import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const conversationId = searchParams.get("conversationId")!;
  const msgs = await prisma.directMessage.findMany({ where: { conversationId }, include: { sender: { select: { id: true, name: true } } }, orderBy: { createdAt: "asc" } });
  return NextResponse.json(msgs);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const senderId = (session.user as { id: string }).id;
  const { conversationId, content } = await req.json();
  const m = await prisma.directMessage.create({ data: { conversationId, senderId, content } });
  return NextResponse.json(m);
}
