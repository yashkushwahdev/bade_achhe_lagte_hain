import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, GitCommit, GitFork, Star, FolderGit2 } from "lucide-react";

export default async function RepositoriesPage() {
  const repositories = await prisma.repository.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      User: { select: { name: true, email: true } },
    },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Repositories</h1>
        <p className="text-neutral-400 mt-1">Manage all projects and source code on the platform.</p>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800 flex flex-row items-center justify-between py-4">
          <CardTitle className="text-white text-lg font-medium">All Repositories</CardTitle>
          <span className="text-neutral-400 text-sm">{repositories.length} total</span>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-neutral-400">
              <thead className="text-xs text-neutral-500 uppercase bg-neutral-950/50 border-b border-neutral-800">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Repository</th>
                  <th scope="col" className="px-6 py-4 font-medium">Owner</th>
                  <th scope="col" className="px-6 py-4 font-medium">Visibility</th>
                  <th scope="col" className="px-6 py-4 font-medium">Stats</th>
                  <th scope="col" className="px-6 py-4 font-medium">Created At</th>
                  <th scope="col" className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {repositories.map((repo) => (
                  <tr key={repo.id} className="hover:bg-neutral-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-neutral-800 rounded-md">
                          <FolderGit2 className="w-4 h-4 text-neutral-300" />
                        </div>
                        <div>
                          <div className="text-white font-medium">{repo.name}</div>
                          {repo.language && (
                            <div className="text-xs flex items-center gap-1.5 mt-0.5">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.techColor || "#3b82f6" }}></span>
                              {repo.language}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-white">{repo.User.name || "Unknown"}</div>
                      <div className="text-xs text-neutral-500">{repo.User.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                        repo.isPublic 
                          ? "bg-green-400/10 text-green-400 border-green-500/20" 
                          : "bg-neutral-800 text-neutral-400 border-neutral-700"
                      }`}>
                        {repo.isPublic ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {repo.isPublic ? "Public" : "Private"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1" title="Stars">
                          <Star className="w-3.5 h-3.5 text-yellow-500" /> {repo.stars}
                        </span>
                        <span className="flex items-center gap-1" title="Forks">
                          <GitFork className="w-3.5 h-3.5 text-blue-400" /> {repo.forksCount}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(repo.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-500 hover:text-blue-400 font-medium text-sm transition-colors">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
                {repositories.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-neutral-500">
                      No repositories found.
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
