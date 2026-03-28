import { prisma } from "@/lib/prisma";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    take: 50,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Users</h1>
        <p className="text-neutral-400 mt-2">Manage all registered users, permissions, and roles.</p>
      </div>

      <div className="rounded-xl overflow-hidden border border-neutral-800 shadow-xl shadow-black/20">
        <Table>
          <TableHeader className="bg-neutral-900 border-b border-neutral-800">
            <TableRow className="hover:bg-neutral-900">
              <TableHead className="text-neutral-400 font-medium">User</TableHead>
              <TableHead className="text-neutral-400 font-medium">Email</TableHead>
              <TableHead className="text-neutral-400 font-medium">Role</TableHead>
              <TableHead className="text-neutral-400 font-medium text-right">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-neutral-950">
            {users.map((user) => (
              <TableRow key={user.id} className="border-b border-neutral-800 hover:bg-neutral-900/50 transition-colors">
                <TableCell className="font-medium text-white flex items-center py-4">
                  <Avatar className="h-8 w-8 mr-3 border border-neutral-800 bg-neutral-900">
                    <AvatarFallback className="bg-transparent text-neutral-300 text-xs font-semibold">
                      {user.name?.charAt(0)?.toUpperCase() || user.username?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  {user.name || user.username || "Unknown User"}
                </TableCell>
                <TableCell className="text-neutral-400">{user.email}</TableCell>
                <TableCell>
                  <Badge 
                    variant={user.role === "admin" || user.role === "super_admin" ? "default" : "outline"}
                    className={user.role === "admin" || user.role === "super_admin" ? "bg-blue-600/20 text-blue-400 border-blue-500/30 hover:bg-blue-600/30" : "text-neutral-400 border-neutral-700 bg-neutral-900/50 hover:bg-neutral-800"}
                  >
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-neutral-400">
                  {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                </TableCell>
              </TableRow>
            ))}
            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-12 text-neutral-500">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <p className="text-lg">No users found.</p>
                    <p className="text-sm">Users will appear here once they register.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
