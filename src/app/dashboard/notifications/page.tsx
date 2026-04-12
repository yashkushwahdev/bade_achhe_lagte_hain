import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bell, Send, Users, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function NotificationsPage() {
  const recentNotifications = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      User: { select: { name: true, email: true } }
    },
    take: 20,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Communications & Alerts</h1>
        <p className="text-neutral-400 mt-1">Dispatch announcements and system updates to developers.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-blue-500" />
              Send System Announcement
            </CardTitle>
            <CardDescription className="text-neutral-400">
              Broadcast a message to users across the platform.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Message Title</label>
              <input 
                type="text" 
                placeholder="Platform Maintenance Notice" 
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Target Audience</label>
              <div className="flex gap-2">
                <Button variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30 hover:bg-blue-500/20">All Users</Button>
                <Button variant="outline" className="bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white">Admins Only</Button>
                <Button variant="outline" className="bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white">Active Developers</Button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Content</label>
              <textarea 
                rows={4}
                placeholder="Write your announcement here..." 
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
              />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <Send className="w-4 h-4" />
              Dispatch Announcement
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="border-b border-neutral-800 py-4">
            <CardTitle className="text-white text-lg font-medium flex items-center gap-2">
              <Bell className="w-5 h-5 text-neutral-400" />
              Recently Sent Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-neutral-800">
              {recentNotifications.map((notif) => (
                <div key={notif.id} className="p-4 hover:bg-neutral-800/30 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-white text-sm font-medium font-sans">{notif.title}</p>
                      <p className="text-neutral-400 text-xs mt-1">{notif.message}</p>
                      <p className="text-neutral-500 text-xs mt-2 flex items-center gap-1">
                        <Users className="w-3 h-3" /> To: {notif.User.name} ({notif.User.email})
                      </p>
                    </div>
                    <span className="text-neutral-500 text-xs whitespace-nowrap">
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
              {recentNotifications.length === 0 && (
                <p className="text-neutral-500 text-sm text-center py-12">No notifications sent recently.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
