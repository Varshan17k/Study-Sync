import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const subject = searchParams.get("subject");
  const notes = await prisma.note.findMany({
    where: {
      AND: [
        q ? { OR: [{ title: { contains: q } }, { description: { contains: q } }, { tags: { contains: q } }, { topic: { contains: q } }] } : {},
        subject ? { subject: { name: subject } } : {},
      ],
    },
    include: { uploader: { select: { name: true, email: true } }, subject: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json(notes);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const body = await req.json();
  const note = await prisma.note.create({ data: { ...body, uploaderId: userId } });
  return NextResponse.json(note);
}
