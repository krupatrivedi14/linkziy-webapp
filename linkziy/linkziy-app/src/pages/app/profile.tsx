import * as React from "react";
import { toast } from "sonner";
import { Camera, Linkedin, Twitter, Globe } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/auth-context";
import { initials, sleep } from "@/lib/utils";

export function ProfilePage() {
  const { user } = useAuth();
  const [saving, setSaving] = React.useState(false);
  const [name, setName] = React.useState(user?.name ?? "Jordan Casey");
  const [company, setCompany] = React.useState(user?.company || "Northpeak");
  const [bio, setBio] = React.useState("Building the LinkedIn growth motion for B2B founders. Ex-sales, now full-time on content + outbound.");

  const handleSave = async () => {
    setSaving(true);
    await sleep(700);
    setSaving(false);
    toast.success("Profile updated");
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your public profile and personal details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal information</CardTitle>
          <CardDescription>This is how you'll appear across Linkziy.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarFallback style={{ background: user?.avatarColor ?? "#7c5cff" }} className="text-lg">
                  {initials(name)}
                </AvatarFallback>
              </Avatar>
              <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface-2 bg-white/10 text-foreground hover:bg-white/20">
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div>
              <Button variant="secondary" size="sm">Upload new photo</Button>
              <p className="mt-1.5 text-xs text-muted-foreground-2">JPG or PNG. Max 2MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-name">Full name</Label>
              <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-email">Email address</Label>
              <Input id="p-email" type="email" defaultValue={user?.email ?? "you@linkziy.com"} disabled />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-company">Company</Label>
              <Input id="p-company" value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-title">Job title</Label>
              <Input id="p-title" defaultValue="Founder & CEO" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="p-bio">Bio</Label>
            <Textarea id="p-bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
            <p className="text-right text-xs text-muted-foreground-2">{bio.length} / 200</p>
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2.5">
          <Button variant="secondary">Cancel</Button>
          <Button onClick={handleSave} loading={saving}>Save changes</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social links</CardTitle>
          <CardDescription>Connected accounts shown on your public profile card.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <Linkedin className="h-4 w-4 shrink-0 text-[#0a66c2]" />
            <Input defaultValue="linkedin.com/in/jordan-casey" className="flex-1" />
          </div>
          <Separator />
          <div className="flex items-center gap-3">
            <Twitter className="h-4 w-4 shrink-0 text-[#1d9bf0]" />
            <Input defaultValue="x.com/jordancasey" className="flex-1" />
          </div>
          <Separator />
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Input placeholder="Personal website (optional)" className="flex-1" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
