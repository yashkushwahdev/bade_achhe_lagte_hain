import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Shield, Bell, Database, Code, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="text-neutral-400 mt-2">Configure admin panel preferences, security, and integrations.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="border-b border-neutral-800">
            <CardTitle className="text-white flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-400" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-white text-sm">JWT Session Auth</p>
                <p className="text-xs text-neutral-500">Managed by NextAuth.js</p>
              </div>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/30">Active</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-white text-sm">Role-based Access Control</p>
                <p className="text-xs text-neutral-500">Locks out regular users</p>
              </div>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/30">Enabled</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-white text-sm">Admin-Only Route Middleware</p>
                <p className="text-xs text-neutral-500">Protects /dashboard/*</p>
              </div>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/30">Enabled</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="border-b border-neutral-800">
            <CardTitle className="text-white flex items-center gap-2">
              <Database className="h-5 w-5 text-purple-400" />
              Database
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-white text-sm">PostgreSQL via Prisma</p>
                <p className="text-xs text-neutral-500 font-mono">localhost:5435 / trackcodex</p>
              </div>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/30">Connected</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-white text-sm">Prisma Client</p>
                <p className="text-xs text-neutral-500">v5 (prisma-client-js)</p>
              </div>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/30">Synced</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800 lg:col-span-2">
          <CardHeader className="border-b border-neutral-800">
            <CardTitle className="text-white flex items-center gap-2">
              <Code className="h-5 w-5 text-neutral-400" />
              Stack Info
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {[
                { label: "Framework", value: "Next.js 16" },
                { label: "UI", value: "shadcn/ui + Tailwind" },
                { label: "Auth", value: "NextAuth.js v4" },
                { label: "ORM", value: "Prisma v5" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-neutral-800/50 rounded-lg p-3 border border-neutral-700/50">
                  <p className="text-neutral-500 text-xs mb-1">{label}</p>
                  <p className="text-white font-medium text-sm">{value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
