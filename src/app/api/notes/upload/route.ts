import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const form = await req.formData();
  const file = form.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const filePath = path.join(uploadDir, safeName);
  await writeFile(filePath, buffer);
  const fileUrl = `/uploads/${safeName}`;
  const title = (form.get("title") as string) || file.name;
  const subjectName = form.get("subject") as string | null;
  let subjectId: string | null = null;
  if (subjectName) {
    const s = await prisma.subject.upsert({ where: { name: subjectName }, create: { name: subjectName }, update: {} });
    subjectId = s.id;
  }
  const note = await prisma.note.create({
    data: {
      title,
      description: (form.get("description") as string) || null,
      subjectId,
      department: (form.get("department") as string) || null,
      semester: form.get("semester") ? Number(form.get("semester")) : null,
      topic: (form.get("topic") as string) || null,
      academicYear: (form.get("academicYear") as string) || null,
      tags: (form.get("tags") as string) || null,
      fileUrl,
      fileType: file.type,
      fileSize: file.size,
      uploaderId: userId,
    },
  });
  return NextResponse.json(note);
}
