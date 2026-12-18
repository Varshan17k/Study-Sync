import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fromUserId = (session.user as { id: string }).id;
  const { toUserId } = await req.json();
  try {
    await prisma.studyPartnerRequest.create({ data: { fromUserId, toUserId } });
  } catch (e) {
    return NextResponse.json({ error: "Already requested" }, { status: 400 });
  }
  await prisma.notification.create({ data: { userId: toUserId, type: "partner_request", title: "New study partner request", message: "Someone wants to study with you", link: "/partners" } });
  return NextResponse.json({ ok: true });
}
