import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const users = await prisma.user.findMany({
    where: { id: { not: userId } },
    include: { profile: true, subjects: { include: { subject: true } } },
  });
  const mySubjects = await prisma.studentSubject.findMany({ where: { userId }, include: { subject: true } });
  const mySet = new Set(mySubjects.map((s) => s.subjectId));
  const result = users.map((u) => {
    const theirSubjects = u.subjects.map((s) => s.subjectId);
    const common = theirSubjects.filter((s) => mySet.has(s)).length;
    const total = new Set([...mySet, ...theirSubjects]).size || 1;
    const score = Math.round((common / total) * 100);
    return {
      id: u.id,
      name: u.name || u.email,
      email: u.email,
      college: u.profile?.college,
      department: u.profile?.department,
      year: u.profile?.year,
      bio: u.profile?.bio,
      subjects: u.subjects.map((s) => s.subject.name),
      commonSubjects: u.subjects.filter((s) => mySet.has(s.subjectId)).map((s) => s.subject.name),
      score,
    };
  }).sort((a, b) => b.score - a.score);
  return NextResponse.json(result);
}
