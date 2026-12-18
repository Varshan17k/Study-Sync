import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const posts = await prisma.communityPost.findMany({ include: { author: { select: { name: true, email: true } }, _count: { select: { comments: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const authorId = (session.user as { id: string }).id;
  const { title, content, tags } = await req.json();
  const p = await prisma.communityPost.create({ data: { authorId, title, content, tags } });
  return NextResponse.json(p);
}
