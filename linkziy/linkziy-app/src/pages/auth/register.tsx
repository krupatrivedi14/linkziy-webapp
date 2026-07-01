import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Eye, EyeOff, ArrowRight, Linkedin, Check } from "lucide-react";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";

const requirements = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "One number", test: (v: string) => /\d/.test(v) },
  { label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
];

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const allRequirementsMet = requirements.every((r) => r.test(password));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allRequirementsMet) {
      toast.error("Please meet all password requirements before continuing.");
      return;
    }
    setLoading(true);
    try {
      await register(name || "New user", email, password);
      toast.success("Account created — let's get you set up.");
      navigate("/onboarding", { replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Start your free trial" subtitle="14 days free. No credit card required.">
      <Button variant="secondary" className="w-full" type="button">
        <Linkedin className="h-4 w-4" /> Sign up with LinkedIn
      </Button>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/[0.08]" />
        <span className="text-xs text-muted-foreground-2">or continue with email</span>
        <div className="h-px flex-1 bg-white/[0.08]" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jordan Casey" />
        </div>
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
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-1 flex flex-col gap-1">
            {requirements.map((r) => {
              const met = r.test(password);
              return (
                <div
                  key={r.label}
                  className={cn(
                    "flex items-center gap-1.5 text-xs transition-colors",
                    met ? "text-accent-light" : "text-muted-foreground-2"
                  )}
                >
                  <Check className={cn("h-3 w-3", met ? "text-accent" : "text-muted-foreground-2/50")} /> {r.label}
                </div>
              );
            })}
          </div>
        </div>
        <Button type="submit" loading={loading} className="mt-1 w-full">
          {!loading && (
            <>
              Create account <ArrowRight className="h-4 w-4 opacity-75" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground-2">
        By creating an account you agree to Linkziy's Terms of Service and Privacy Policy.
      </p>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary-light hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
