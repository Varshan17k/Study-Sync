import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const authorId = (session.user as { id: string }).id;
  const { id } = await params;
  const { content } = await req.json();
  const c = await prisma.postComment.create({ data: { postId: id, authorId, content } });
  return NextResponse.json(c);
}
