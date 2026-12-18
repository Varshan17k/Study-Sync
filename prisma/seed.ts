import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const subjects = ["Mathematics", "Physics", "Chemistry", "Computer Science", "Biology", "English", "History"];
  for (const name of subjects) {
    await prisma.subject.upsert({ where: { name }, create: { name }, update: {} });
  }
  const cs = await prisma.subject.findUniqueOrThrow({ where: { name: "Computer Science" } });

  const password = process.env.SEED_PASSWORD ?? "password123";
  const passwordHash = await bcrypt.hash(password, 10);
  const users = [
    { name: "Alice Johnson", email: "alice@example.com", college: "MIT", department: "CS", year: 2 },
    { name: "Bob Smith", email: "bob@example.com", college: "Stanford", department: "Physics", year: 3 },
    { name: "Carol Lee", email: "carol@example.com", college: "Harvard", department: "Math", year: 1 },
  ];
  for (const u of users) {
    const user = await prisma.user.upsert({ where: { email: u.email }, create: { name: u.name, email: u.email, passwordHash }, update: {} });
    await prisma.studentProfile.upsert({ where: { userId: user.id }, create: { userId: user.id, fullName: u.name, college: u.college, department: u.department, year: u.year, bio: "Demo student" }, update: {} });
    await prisma.studentSubject.upsert({ where: { userId_subjectId_type: { userId: user.id, subjectId: cs.id, type: "studying" } }, create: { userId: user.id, subjectId: cs.id, type: "studying" }, update: {} });
  }
  console.log("Seeded demo data");
}

main().then(() => prisma.$disconnect()).catch((e) => { console.error(e); prisma.$disconnect(); process.exit(1); });