import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, Trophy, MessageSquare, Activity, TrendingUp, UserCheck, AlertTriangle } from "lucide-react";
import { DashboardCharts } from "@/components/ui/dashboard-charts";

export default async function Dashboard() {
  // Fetch real stats from the database
  const [totalUsers, activeJobs, communityPosts, openReports] = await Promise.all([
    prisma.user.count(),
    prisma.job.count({ where: { status: "Open" } }),
    prisma.communityPost.count(),
    prisma.user.count({ where: { accountLocked: true } }),
  ]);

  const recentUsers = await prisma.user.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  const recentJobs = await prisma.job.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, type: true, status: true, createdAt: true },
  });

  const stats = [
    { name: "Total Users", value: totalUsers.toLocaleString(), icon: Users, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-500/20" },
    { name: "Active Jobs", value: activeJobs.toLocaleString(), icon: Briefcase, color: "text-green-400", bg: "bg-green-400/10 border-green-500/20" },
    { name: "Community Posts", value: communityPosts.toLocaleString(), icon: MessageSquare, color: "text-purple-400", bg: "bg-purple-400/10 border-purple-500/20" },
    { name: "Locked Accounts", value: openReports.toLocaleString(), icon: AlertTriangle, color: "text-red-400", bg: "bg-red-400/10 border-red-500/20" },
  ];

  // Dummy data for charts - in real app, group by date using Prisma
  const userGrowthData = [
    { date: "Mon", users: Math.floor(Math.random() * 50) + 10 },
    { date: "Tue", users: Math.floor(Math.random() * 80) + 20 },
    { date: "Wed", users: Math.floor(Math.random() * 120) + 40 },
    { date: "Thu", users: Math.floor(Math.random() * 100) + 60 },
    { date: "Fri", users: Math.floor(Math.random() * 150) + 80 },
    { date: "Sat", users: Math.floor(Math.random() * 90) + 100 },
    { date: "Sun", users: totalUsers },
  ];

  const repoTrendsData = [
    { date: "Mon", repos: 5 },
    { date: "Tue", repos: 12 },
    { date: "Wed", repos: 25 },
    { date: "Thu", repos: 18 },
    { date: "Fri", repos: 30 },
    { date: "Sat", repos: 42 },
    { date: "Sun", repos: 55 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-neutral-400 mt-1">Welcome to the TrackCodex Administrative Control Center.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name} className={`bg-neutral-900 border ${stat.bg} shadow-lg`}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">{stat.name}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <DashboardCharts userGrowth={userGrowthData} repoTrends={repoTrendsData} />

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Users */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="border-b border-neutral-800">
            <CardTitle className="text-white flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-blue-400" />
              Recent Sign-ups
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-neutral-800">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between px-6 py-3.5 hover:bg-neutral-800/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-white">{user.name || "—"}</p>
                    <p className="text-xs text-neutral-500">{user.email}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${user.role === "admin" || user.role === "super_admin" ? "bg-blue-400/10 text-blue-400 border-blue-500/30" : "bg-neutral-800 text-neutral-400 border-neutral-700"}`}>
                    {user.role}
                  </span>
                </div>
              ))}
              {recentUsers.length === 0 && (
                <p className="text-neutral-500 text-sm text-center py-8">No users yet.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Jobs */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="border-b border-neutral-800">
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              Recent Job Postings
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-neutral-800">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between px-6 py-3.5 hover:bg-neutral-800/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-white">{job.title}</p>
                    <p className="text-xs text-neutral-500">{job.type}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${job.status === "Open" ? "bg-green-400/10 text-green-400 border-green-500/30" : "bg-neutral-800 text-neutral-400 border-neutral-700"}`}>
                    {job.status}
                  </span>
                </div>
              ))}
              {recentJobs.length === 0 && (
                <p className="text-neutral-500 text-sm text-center py-8">No jobs posted yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
