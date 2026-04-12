import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Bot, Zap, MessageSquare } from "lucide-react";

export default async function AIUsagePage() {
  const [totalTasks, totalSessions, recentTasks] = await Promise.all([
    prisma.aITask.count(),
    prisma.agentSession.count(),
    prisma.aITask.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        Repository: { select: { name: true, ownerId: true } }
      },
      take: 20,
    })
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">AI Usage Control</h1>
        <p className="text-neutral-400 mt-1">Monitor AI model executions and token consumption.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Total AI Tasks</CardTitle>
            <div className="p-2 rounded-lg bg-blue-400/10 border border-blue-500/20">
              <Zap className="h-4 w-4 text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{totalTasks.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Agent Sessions</CardTitle>
            <div className="p-2 rounded-lg bg-purple-400/10 border border-purple-500/20">
              <Bot className="h-4 w-4 text-purple-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{totalSessions.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">System Status</CardTitle>
            <div className="p-2 rounded-lg bg-green-400/10 border border-green-500/20">
              <Cpu className="h-4 w-4 text-green-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-400">Operational</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800 py-4">
          <CardTitle className="text-white text-lg font-medium">Recent AI Computations</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-neutral-400">
              <thead className="text-xs text-neutral-500 uppercase bg-neutral-950/50 border-b border-neutral-800">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Model & Task</th>
                  <th scope="col" className="px-6 py-4 font-medium">Repository</th>
                  <th scope="col" className="px-6 py-4 font-medium">Status</th>
                  <th scope="col" className="px-6 py-4 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {recentTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-neutral-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-neutral-800 rounded-md">
                          <MessageSquare className="w-4 h-4 text-neutral-300" />
                        </div>
                        <div>
                          <div className="text-white font-medium">{task.taskName}</div>
                          <div className="text-xs text-neutral-500 mt-0.5">{task.model}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white">
                      {task.Repository.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                        task.status === "COMPLETED" || task.status === "SUCCESS"
                          ? "bg-green-400/10 text-green-400 border-green-500/20" 
                          : "bg-yellow-400/10 text-yellow-500 border-yellow-500/20"
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(task.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {recentTasks.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-neutral-500">
                      No AI tasks logged recently.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
