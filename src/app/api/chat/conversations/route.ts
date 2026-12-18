import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const convs = await prisma.directConversation.findMany({
    where: { OR: [{ userAId: userId }, { userBId: userId }] },
    include: { userA: { select: { id: true, name: true, email: true } }, userB: { select: { id: true, name: true, email: true } }, messages: { orderBy: { createdAt: "desc" }, take: 1 } },
  });
  const result = convs.map((c) => {
    const other = c.userAId === userId ? c.userB : c.userA;
    return { id: c.id, other, lastMessage: c.messages[0]?.content, lastAt: c.messages[0]?.createdAt };
  });
  return NextResponse.json(result);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { otherUserId } = await req.json();
  const [a, b] = userId < otherUserId ? [userId, otherUserId] : [otherUserId, userId];
  let conv = await prisma.directConversation.findUnique({ where: { userAId_userBId: { userAId: a, userBId: b } } });
  if (!conv) conv = await prisma.directConversation.create({ data: { userAId: a, userBId: b } });
  return NextResponse.json(conv);
}
