import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { token, password } = await req.json();
  if (!token || !password)
    return NextResponse.json({ error: "Missing token or password" }, { status: 400 });
  const rec = await prisma.passwordResetToken.findUnique({ where: { token } });
  if (!rec || rec.expiresAt < new Date())
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { email: rec.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });
  await prisma.passwordResetToken.delete({ where: { token } });
  return NextResponse.json({ ok: true });
}