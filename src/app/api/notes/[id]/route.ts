import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await prisma.note.findUnique({ where: { id }, include: { uploader: { select: { name: true, email: true } }, subject: true, comments: { include: { user: { select: { name: true } } }, orderBy: { createdAt: "desc" } }, ratings: true, bookmarks: true } });
  if (!note) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(note);
}
