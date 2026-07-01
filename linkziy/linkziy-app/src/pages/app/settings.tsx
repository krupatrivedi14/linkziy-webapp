import * as React from "react";
import { toast } from "sonner";
import { Shield, Bell, Palette, Globe2, KeyRound, Trash2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { sleep } from "@/lib/utils";

function SettingRow({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p className="text-[0.9rem] font-medium text-foreground">{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground-2">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function SettingsPage() {
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await sleep(900);
    setDeleting(false);
    setDeleteOpen(false);
    toast.error("Account deletion requested — check your email to confirm.");
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your workspace preferences and security.</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="mb-2 flex-wrap">
          <TabsTrigger value="general" className="gap-1.5"><Globe2 className="h-3.5 w-3.5" /> General</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-1.5"><Bell className="h-3.5 w-3.5" /> Notifications</TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5"><Shield className="h-3.5 w-3.5" /> Security</TabsTrigger>
          <TabsTrigger value="appearance" className="gap-1.5"><Palette className="h-3.5 w-3.5" /> Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Workspace</CardTitle>
              <CardDescription>General preferences for your workspace.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-white/[0.06]">
              <SettingRow title="Time zone" description="Used for scheduling posts and sequences">
                <Select defaultValue="et">
                  <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="et">Eastern Time</SelectItem>
                    <SelectItem value="ct">Central Time</SelectItem>
                    <SelectItem value="pt">Pacific Time</SelectItem>
                    <SelectItem value="ist">India Standard Time</SelectItem>
                  </SelectContent>
                </Select>
              </SettingRow>
              <SettingRow title="Language" description="Interface display language">
                <Select defaultValue="en">
                  <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                  </SelectContent>
                </Select>
              </SettingRow>
              <SettingRow title="Auto-pause on low reply rate" description="Pause sequences automatically below 5% reply rate">
                <Switch defaultChecked />
              </SettingRow>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification preferences</CardTitle>
              <CardDescription>Choose what you get notified about.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-white/[0.06]">
              <SettingRow title="New replies" description="Get notified when a lead replies to a sequence">
                <Switch defaultChecked />
              </SettingRow>
              <SettingRow title="Meetings booked" description="Get notified when a meeting is auto-booked">
                <Switch defaultChecked />
              </SettingRow>
              <SettingRow title="Content published" description="Get notified when a scheduled post goes live">
                <Switch defaultChecked />
              </SettingRow>
              <SettingRow title="Weekly performance digest" description="A summary email every Monday morning">
                <Switch defaultChecked />
              </SettingRow>
              <SettingRow title="Product updates" description="News about new Linkziy features">
                <Switch />
              </SettingRow>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Update your password regularly to keep your account secure.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="current-pw">Current password</Label>
                <Input id="current-pw" type="password" placeholder="••••••••" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-pw">New password</Label>
                  <Input id="new-pw" type="password" placeholder="••••••••" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="confirm-pw">Confirm password</Label>
                  <Input id="confirm-pw" type="password" placeholder="••••••••" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button><KeyRound className="h-4 w-4" /> Update password</Button>
            </CardFooter>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Two-factor authentication</CardTitle>
              <CardDescription>Add an extra layer of security to your account.</CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow title="Authenticator app" description="Use an app like Google Authenticator or 1Password">
                <Switch />
              </SettingRow>
            </CardContent>
          </Card>

          <Card className="mt-4 border-destructive/25">
            <CardHeader>
              <CardTitle className="text-destructive-light">Danger zone</CardTitle>
              <CardDescription>Permanently delete your account and all associated data.</CardDescription>
            </CardHeader>
            <CardFooter className="justify-end">
              <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
                <Trash2 className="h-4 w-4" /> Delete account
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>Linkziy is designed dark-first for long working sessions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { name: "Midnight", active: true, bg: "#0a0b10" },
                  { name: "Slate", bg: "#12141c" },
                  { name: "System", bg: "linear-gradient(135deg,#0a0b10,#1c1d29)" },
                ].map((t) => (
                  <button
                    key={t.name}
                    className={`rounded-xl border p-3 text-left ${t.active ? "border-primary/40 bg-primary-soft" : "border-white/10 bg-white/[0.02]"}`}
                  >
                    <div className="mb-2 h-12 w-full rounded-lg" style={{ background: t.bg }} />
                    <span className="text-xs font-medium text-foreground">{t.name}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete your account?</DialogTitle>
            <DialogDescription>
              This will permanently delete your workspace, sequences, content, and lead data. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <Separator />
          <DialogFooter>
            <Button variant="secondary" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} loading={deleting}>Delete permanently</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
