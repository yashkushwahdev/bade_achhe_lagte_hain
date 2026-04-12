import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TerminalSquare, ShieldAlert, Activity, FileJson } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function SystemLogsPage() {
  const auditLogs = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      User: { select: { name: true, email: true } }
    },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">System Logs</h1>
          <p className="text-neutral-400 mt-1">Audit trails, activity records, and system backups.</p>
        </div>
        <Button className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700">
          Export DB Backup (.sql)
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Total Audit Events</CardTitle>
            <ShieldAlert className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{(auditLogs.length).toLocaleString()}+</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800 py-4 flex flex-row items-center justify-between">
          <CardTitle className="text-white text-lg font-medium flex items-center gap-2">
            <TerminalSquare className="w-5 h-5 text-neutral-400" />
            Security Audit Trail
          </CardTitle>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="bg-neutral-950 border border-neutral-800 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-neutral-700"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-neutral-400">
              <thead className="text-xs text-neutral-500 uppercase bg-neutral-950/50 border-b border-neutral-800">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Actor</th>
                  <th scope="col" className="px-6 py-4 font-medium">Action</th>
                  <th scope="col" className="px-6 py-4 font-medium">Resource</th>
                  <th scope="col" className="px-6 py-4 font-medium">IP Address</th>
                  <th scope="col" className="px-6 py-4 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800 font-mono text-xs">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-neutral-800/30 transition-colors">
                    <td className="px-6 py-3">
                      <div className="text-white font-sans text-sm">{log.User.name}</div>
                      <div className="text-neutral-500">{log.User.email}</div>
                    </td>
                    <td className="px-6 py-3">
                      <span className="px-2 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-neutral-300">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-neutral-300">
                      {log.resource}
                    </td>
                    <td className="px-6 py-3">
                      {log.ipAddress || "—"}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {auditLogs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-neutral-500 font-sans text-sm">
                      No audit logs captured.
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
