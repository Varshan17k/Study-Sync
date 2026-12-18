"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, BookOpen, MessageSquare, UsersRound, Timer, CalendarDays,
  Target, MessageCircle, Bell, BarChart3, Settings, Shield
} from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/partners", label: "Find Partners", icon: Users },
  { href: "/notes", label: "Notes Library", icon: BookOpen },
  { href: "/groups", label: "Study Groups", icon: UsersRound },
  { href: "/rooms", label: "Study Rooms", icon: MessageCircle },
  { href: "/pomodoro", label: "Pomodoro", icon: Timer },
  { href: "/planner", label: "Planner", icon: CalendarDays },
  { href: "/goals", label: "Goals", icon: Target },
  { href: "/community", label: "Community", icon: MessageSquare },
  { href: "/chat", label: "Messages", icon: MessageCircle },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: Shield },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex w-60 flex-col border-r border-border bg-surface h-screen sticky top-0">
      <div className="px-5 py-5 text-xl font-bold text-accent">StudySync</div>
      <nav className="flex-1 overflow-y-auto px-3 space-y-1">
        {items.map((it) => {
          const active = pathname === it.href || pathname.startsWith(it.href + "/");
          const Icon = it.icon;
          return (
            <Link key={it.href} href={it.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${active ? "bg-accent/10 text-accent font-medium" : "text-foreground hover:bg-background"}`}>
              <Icon size={18} /> {it.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
