import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: Request) {
  const { email } = await req.json();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return NextResponse.json({ ok: true }); // don't leak
  const token = crypto.randomBytes(32).toString("hex");
  await prisma.passwordResetToken.create({ data: { email, token, expiresAt: new Date(Date.now() + 1000 * 60 * 30) } });
  // In production, email this link. In dev, return it.
  return NextResponse.json({ ok: true, resetUrl: `/reset-password?token=${token}` });
}
