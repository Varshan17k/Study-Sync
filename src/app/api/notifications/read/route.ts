import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { id } = await req.json().catch(() => ({}));
  if (id) await prisma.notification.update({ where: { id }, data: { read: true } });
  else await prisma.notification.updateMany({ where: { userId }, data: { read: true } });
  return NextResponse.json({ ok: true });
}
