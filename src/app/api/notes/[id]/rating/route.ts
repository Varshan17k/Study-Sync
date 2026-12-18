import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { id } = await params;
  const { rating } = await req.json();
  await prisma.noteRating.upsert({ where: { userId_noteId: { userId, noteId: id } }, create: { userId, noteId: id, rating }, update: { rating } });
  return NextResponse.json({ ok: true });
}
