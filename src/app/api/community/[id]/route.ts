import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await prisma.communityPost.findUnique({ where: { id }, include: { author: { select: { name: true, email: true } }, comments: { include: { author: { select: { name: true } } }, orderBy: { createdAt: "asc" } } } });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}
