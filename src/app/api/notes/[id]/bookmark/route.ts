import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { id } = await params;
  const existing = await prisma.noteBookmark.findUnique({ where: { userId_noteId: { userId, noteId: id } } });
  if (existing) {
    await prisma.noteBookmark.delete({ where: { userId_noteId: { userId, noteId: id } } });
    return NextResponse.json({ bookmarked: false });
  }
  await prisma.noteBookmark.create({ data: { userId, noteId: id } });
  return NextResponse.json({ bookmarked: true });
}
