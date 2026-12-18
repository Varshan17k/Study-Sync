import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { requestId, action } = await req.json();
  const r = await prisma.studyPartnerRequest.findUnique({ where: { id: requestId } });
  if (!r || r.toUserId !== userId) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (action === "accept") {
    await prisma.studyPartnerRequest.update({ where: { id: requestId }, data: { status: "accepted" } });
    await prisma.connection.create({ data: { userAId: r.fromUserId, userBId: r.toUserId } }).catch(() => {});
    await prisma.notification.create({ data: { userId: r.fromUserId, type: "partner_accepted", title: "Request accepted", message: "Your study partner request was accepted", link: "/partners" } });
  } else {
    await prisma.studyPartnerRequest.update({ where: { id: requestId }, data: { status: "rejected" } });
  }
  return NextResponse.json({ ok: true });
}
