import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GitPullRequest, GitMerge, XCircle, CheckCircle2 } from "lucide-react";

export default async function PullRequestsPage() {
  const pullRequests = await prisma.pullRequest.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      User_PullRequest_authorIdToUser: { select: { name: true, email: true } },
      Repository: { select: { name: true } }
    },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Pull Requests</h1>
        <p className="text-neutral-400 mt-1">Monitor code reviews and moderation actions.</p>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800 flex flex-row items-center justify-between py-4">
          <CardTitle className="text-white text-lg font-medium">Recent Pull Requests</CardTitle>
          <span className="text-neutral-400 text-sm">{pullRequests.length} total</span>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-neutral-400">
              <thead className="text-xs text-neutral-500 uppercase bg-neutral-950/50 border-b border-neutral-800">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">PR Title</th>
                  <th scope="col" className="px-6 py-4 font-medium">Repository</th>
                  <th scope="col" className="px-6 py-4 font-medium">Author</th>
                  <th scope="col" className="px-6 py-4 font-medium">Status</th>
                  <th scope="col" className="px-6 py-4 font-medium">Created At</th>
                  <th scope="col" className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {pullRequests.map((pr) => (
                  <tr key={pr.id} className="hover:bg-neutral-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-neutral-800 rounded-md">
                          <GitPullRequest className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div>
                          <div className="text-white font-medium">
                            {pr.title} <span className="text-neutral-500 font-normal">#{pr.number}</span>
                          </div>
                          <div className="text-xs text-neutral-500 mt-0.5">
                            {pr.base} ← {pr.head}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white">
                      {pr.Repository.name}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-white">{pr.User_PullRequest_authorIdToUser.name || "Unknown"}</div>
                      <div className="text-xs text-neutral-500">{pr.User_PullRequest_authorIdToUser.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      {pr.status === "OPEN" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-emerald-400/10 text-emerald-400 border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" /> Open
                        </span>
                      )}
                      {pr.status === "MERGED" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-purple-400/10 text-purple-400 border-purple-500/20">
                          <GitMerge className="w-3 h-3" /> Merged
                        </span>
                      )}
                      {pr.status === "CLOSED" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-red-400/10 text-red-400 border-red-500/20">
                          <XCircle className="w-3 h-3" /> Closed
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(pr.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-500 hover:text-blue-400 font-medium text-sm transition-colors">
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
                {pullRequests.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-neutral-500">
                      No pull requests found.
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
