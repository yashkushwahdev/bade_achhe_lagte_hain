import { prisma } from "@/lib/prisma";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2 } from "lucide-react";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    take: 50,
    orderBy: { createdAt: "desc" },
    include: {
      User: true,
      Organization: true,
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Jobs / Opportunities</h1>
          <p className="text-neutral-400 mt-2">Manage job postings, approve user submissions, and manage visibility.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
          <Plus className="mr-2 h-4 w-4" />
          Add New Job
        </Button>
      </div>

      <div className="rounded-xl overflow-hidden border border-neutral-800 shadow-xl shadow-black/20">
        <Table>
          <TableHeader className="bg-neutral-900 border-b border-neutral-800">
            <TableRow className="hover:bg-neutral-900">
              <TableHead className="text-neutral-400 font-medium">Job Title</TableHead>
              <TableHead className="text-neutral-400 font-medium">Company / Poster</TableHead>
              <TableHead className="text-neutral-400 font-medium">Type</TableHead>
              <TableHead className="text-neutral-400 font-medium">Status</TableHead>
              <TableHead className="text-neutral-400 font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-neutral-950">
            {jobs.map((job) => (
              <TableRow key={job.id} className="border-b border-neutral-800 hover:bg-neutral-900/50 transition-colors">
                <TableCell className="font-medium text-white py-4">
                  {job.title}
                  <div className="text-xs text-neutral-500 mt-1 truncate max-w-[200px]">{job.description.substring(0, 50)}...</div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-neutral-300">{job.Organization?.name || "Independent"}</span>
                    <span className="text-xs text-neutral-500">By: {job.User?.name || job.User?.email}</span>
                  </div>
                </TableCell>
                <TableCell className="text-neutral-400">
                  <Badge variant="outline" className="bg-neutral-800/50 text-neutral-300 border-neutral-700">
                    {job.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="outline"
                    className={job.status === "Open" ? "bg-green-500/10 text-green-400 border-green-500/30" : "text-neutral-400 border-neutral-700 bg-neutral-900/50"}
                  >
                    {job.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-blue-400 hover:bg-blue-400/10">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-red-400 hover:bg-red-400/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {jobs.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-neutral-500">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <p className="text-lg">No jobs posted yet.</p>
                    <Button variant="outline" className="mt-4 border-neutral-700 text-neutral-300 hover:bg-neutral-800">
                      Create the first job
                    </Button>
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
