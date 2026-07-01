import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, MailCheck } from "lucide-react";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sleep } from "@/lib/utils";

export function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await sleep(700);
    setLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <AuthLayout title="Check your inbox" subtitle={`We sent a reset link to ${email || "your email"}.`}>
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent-light">
            <MailCheck className="h-6 w-6" />
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Click the link in the email to reset your password. It should arrive within a couple of minutes.
          </p>
          <Button variant="secondary" className="w-full" onClick={() => setSent(false)}>
            Use a different email
          </Button>
        </div>
        <Link to="/login" className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-primary-light hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to log in
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Enter your work email and we'll send you a reset link.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
          />
        </div>
        <Button type="submit" loading={loading} className="mt-1 w-full">
          {!loading && (
            <>
              Send reset link <ArrowRight className="h-4 w-4 opacity-75" />
            </>
          )}
        </Button>
      </form>
      <Link to="/login" className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-primary-light hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to log in
      </Link>
    </AuthLayout>
  );
}
