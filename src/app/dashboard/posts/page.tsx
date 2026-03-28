import { prisma } from "@/lib/prisma";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Pin } from "lucide-react";

export default async function PostsPage() {
  const posts = await prisma.communityPost.findMany({
    take: 50,
    orderBy: { createdAt: "desc" },
    include: {
      User: { select: { name: true, email: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Community Posts</h1>
        <p className="text-neutral-400 mt-2">Moderate community content. Delete inappropriate posts or pin important ones.</p>
      </div>

      <div className="rounded-xl overflow-hidden border border-neutral-800">
        <Table>
          <TableHeader className="bg-neutral-900 border-b border-neutral-800">
            <TableRow className="hover:bg-neutral-900">
              <TableHead className="text-neutral-400 font-medium">Content</TableHead>
              <TableHead className="text-neutral-400 font-medium">Author</TableHead>
              <TableHead className="text-neutral-400 font-medium">Type</TableHead>
              <TableHead className="text-neutral-400 font-medium">Likes</TableHead>
              <TableHead className="text-neutral-400 font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-neutral-950">
            {posts.map((post) => (
              <TableRow key={post.id} className="border-b border-neutral-800 hover:bg-neutral-900/50 transition-colors">
                <TableCell className="py-4 max-w-sm">
                  {post.title && <p className="font-medium text-white">{post.title}</p>}
                  <p className="text-sm text-neutral-400 truncate">{post.content.substring(0, 80)}...</p>
                  <p className="text-xs text-neutral-600 mt-1">{new Date(post.createdAt).toLocaleDateString()}</p>
                </TableCell>
                <TableCell className="text-neutral-300">{post.User?.name || post.User?.email || "Unknown"}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs bg-neutral-800/50 text-neutral-300 border-neutral-700">{post.type}</Badge>
                </TableCell>
                <TableCell className="text-neutral-400">{post.likes}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-yellow-400 hover:bg-yellow-400/10">
                      <Pin className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-red-400 hover:bg-red-400/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {posts.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-neutral-500">No posts found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
