"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Trophy, 
  FileText, 
  AlertTriangle, 
  Settings,
  LogOut,
  Menu,
  FolderGit2,
  GitPullRequest,
  Cpu,
  Bell,
  TerminalSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/dashboard/users", icon: Users },
  { name: "Repositories", href: "/dashboard/repositories", icon: FolderGit2 },
  { name: "Pull Requests", href: "/dashboard/pull-requests", icon: GitPullRequest },
  { name: "Jobs", href: "/dashboard/jobs", icon: Briefcase },
  { name: "AI Usage", href: "/dashboard/ai-usage", icon: Cpu },
  { name: "Hackathons", href: "/dashboard/hackathons", icon: Trophy },
  { name: "Posts", href: "/dashboard/posts", icon: FileText },
  { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { name: "Reports", href: "/dashboard/reports", icon: AlertTriangle },
  { name: "Logs", href: "/dashboard/logs", icon: TerminalSquare },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auto-refresh the server components every 5 seconds for real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh();
    }, 5000); // 5 seconds polling

    return () => clearInterval(interval);
  }, [router]);

  return (
    <div className="min-h-screen bg-neutral-950 flex dark">
      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/80 lg:hidden backdrop-blur-sm" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-neutral-900 border-r border-neutral-800 transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 flex flex-col
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex shrink-0 h-16 items-center px-6 border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-xl">
          <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20 hidden sm:flex">
            <LayoutDashboard className="text-white h-4 w-4" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">TrackCodex Admin</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                  ${isActive 
                    ? "bg-blue-600/10 text-blue-500 shadow-sm" 
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                  }
                `}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className={`mr-3 h-5 w-5 transition-colors ${isActive ? "text-blue-500" : "text-neutral-500 group-hover:text-neutral-300"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-800 shrink-0 bg-neutral-900/50">
          <div className="flex items-center w-full px-3 py-2 mb-3 rounded-xl bg-neutral-950/50 shadow-inner">
            <Avatar className="h-9 w-9 border border-neutral-800">
              <AvatarFallback className="bg-blue-600 text-white font-medium text-xs">
                {session?.user?.name?.charAt(0)?.toUpperCase() || "A"}
              </AvatarFallback>
            </Avatar>
            <div className="ml-3 truncate">
              <p className="text-sm font-medium text-white truncate">{session?.user?.name || "Admin User"}</p>
              <p className="text-[10px] mt-0.5 uppercase tracking-wider text-blue-500 font-bold">{session?.user?.role || "ADMIN"}</p>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start text-neutral-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut className="mr-3 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 max-h-screen overflow-hidden">
        <header className="h-16 flex shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 bg-neutral-900 border-b border-neutral-800 lg:hidden shadow-sm">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="text-neutral-400 hover:text-white -ml-2">
            <Menu className="h-6 w-6" />
          </Button>
          <span className="text-white font-semibold">TrackCodex</span>
          <div className="w-8" />
        </header>

        <main className="flex-1 overflow-y-auto bg-neutral-950 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
