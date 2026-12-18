import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import Link from "next/link";
import { Bell } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b border-border bg-surface flex items-center justify-between px-4 md:px-6 sticky top-0 z-10">
          <Link href="/dashboard" className="md:hidden text-xl font-bold text-accent">StudySync</Link>
          <div className="hidden md:block text-sm text-muted">Welcome back</div>
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="text-foreground hover:text-accent"><Bell size={20} /></Link>
            <Link href="/profile" className="text-sm text-accent">Profile</Link>
            <Link href="/settings" className="text-sm text-muted">Settings</Link>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
