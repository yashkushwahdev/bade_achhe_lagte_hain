import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Lock, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function ReportsPage() {
  const lockedUsers = await prisma.user.findMany({
    where: { accountLocked: true },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
    take: 20,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Reports & Moderation</h1>
        <p className="text-neutral-400 mt-2">Review flagged content, locked accounts, and take moderation actions.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-neutral-900 border-red-500/20 bg-red-500/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Locked Accounts</CardTitle>
            <Lock className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{lockedUsers.length}</div>
            <p className="text-xs text-neutral-500 mt-1">Users with account restrictions active</p>
          </CardContent>
        </Card>
        <Card className="bg-neutral-900 border-yellow-500/20 bg-yellow-500/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Pending Review</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">0</div>
            <p className="text-xs text-neutral-500 mt-1">Items flagged for review (coming soon)</p>
          </CardContent>
        </Card>
      </div>

      {/* Locked Users List */}
      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800">
          <CardTitle className="text-white flex items-center gap-2">
            <UserX className="h-5 w-5 text-red-400" />
            Locked / Suspended Accounts
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {lockedUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-neutral-500">
              <AlertTriangle className="h-10 w-10 mb-3 opacity-40" />
              <p className="text-lg font-medium">No locked accounts</p>
              <p className="text-sm">All users are in good standing.</p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-800">
              {lockedUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between px-6 py-4 hover:bg-neutral-800/40 transition-colors">
                  <div>
                    <p className="font-medium text-white">{user.name || "Unknown"}</p>
                    <p className="text-sm text-neutral-400">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="bg-red-500/10 text-red-400 border-red-500/30">Locked</Badge>
                    <Button size="sm" variant="outline" className="border-neutral-700 text-neutral-300 hover:bg-neutral-800 text-xs h-7">
                      Unlock
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
