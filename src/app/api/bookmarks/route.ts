import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const bms = await prisma.noteBookmark.findMany({ where: { userId }, include: { note: { include: { subject: true, uploader: { select: { name: true } } } } } });
  return NextResponse.json(bms.map((b) => b.note));
}
