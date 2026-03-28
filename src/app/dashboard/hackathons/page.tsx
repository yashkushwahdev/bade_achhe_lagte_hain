import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Trophy } from "lucide-react";

// These would be stored in DB - for now we mock them
const hackathons = [
  { id: "1", title: "TrackCodex Spring Hack 2026", type: "Online", paid: false, featured: true, deadline: "2026-04-15", status: "Active" },
  { id: "2", title: "AI for Good Hackathon", type: "Hybrid", paid: true, featured: false, deadline: "2026-05-01", status: "Upcoming" },
  { id: "3", title: "Open Source Sprint", type: "Online", paid: false, featured: false, deadline: "2026-03-30", status: "Ended" },
];

export default function HackathonsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Hackathons / Events</h1>
          <p className="text-neutral-400 mt-2">Manage hackathons and competitions. Tag, feature, and publish events.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
          <Plus className="mr-2 h-4 w-4" />
          Add Event
        </Button>
      </div>

      <div className="rounded-xl overflow-hidden border border-neutral-800 shadow-xl shadow-black/20">
        <Table>
          <TableHeader className="bg-neutral-900 border-b border-neutral-800">
            <TableRow className="hover:bg-neutral-900">
              <TableHead className="text-neutral-400 font-medium">Title</TableHead>
              <TableHead className="text-neutral-400 font-medium">Type</TableHead>
              <TableHead className="text-neutral-400 font-medium">Tags</TableHead>
              <TableHead className="text-neutral-400 font-medium">Status</TableHead>
              <TableHead className="text-neutral-400 font-medium">Deadline</TableHead>
              <TableHead className="text-neutral-400 font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-neutral-950">
            {hackathons.map((h) => (
              <TableRow key={h.id} className="border-b border-neutral-800 hover:bg-neutral-900/50 transition-colors">
                <TableCell className="font-medium text-white py-4 flex items-center gap-2">
                  {h.featured && <Trophy className="h-4 w-4 text-yellow-500 shrink-0" />}
                  {h.title}
                </TableCell>
                <TableCell className="text-neutral-400">{h.type}</TableCell>
                <TableCell>
                  <div className="flex gap-1.5">
                    <Badge variant="outline" className="text-xs bg-neutral-800/50 text-neutral-300 border-neutral-700">{h.type}</Badge>
                    <Badge variant="outline" className={`text-xs ${h.paid ? "bg-orange-500/10 text-orange-400 border-orange-500/30" : "bg-green-500/10 text-green-400 border-green-500/30"}`}>
                      {h.paid ? "Paid" : "Free"}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-xs ${h.status === "Active" ? "bg-green-500/10 text-green-400 border-green-500/30" : h.status === "Upcoming" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" : "bg-neutral-800/50 text-neutral-500 border-neutral-700"}`}>
                    {h.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-neutral-400">{h.deadline}</TableCell>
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
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
