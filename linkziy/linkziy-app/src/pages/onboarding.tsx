import * as React from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Linkedin,
  Rocket,
  Building2,
  Users,
  Search,
  PenSquare,
  Sparkles,
  Plus,
  X,
  PartyPopper,
} from "lucide-react";
import { cn, sleep } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Logo } from "@/components/shared/logo";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";
import { useAuth } from "@/context/auth-context";
import { plans } from "@/data/plans";

const STEP_LABELS = ["Connect", "About you", "Company", "Plan", "Team", "Done"];
const LAST_STEP = STEP_LABELS.length - 1;

const USE_CASES = [
  { id: "founder", label: "Founder", desc: "Building pipeline myself", icon: Rocket },
  { id: "agency", label: "Agency", desc: "Running growth for clients", icon: Building2 },
  { id: "sales", label: "Sales team", desc: "Scaling outbound at a company", icon: Users },
  { id: "recruiter", label: "Recruiter", desc: "Sourcing passive candidates", icon: Search },
  { id: "creator", label: "Creator", desc: "Growing an audience", icon: PenSquare },
  { id: "other", label: "Something else", desc: "Just exploring", icon: Sparkles },
];

export function OnboardingPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(0);

  const [connecting, setConnecting] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  const [useCase, setUseCase] = React.useState<string | null>(null);

  const [company, setCompany] = React.useState("");
  const [teamSize, setTeamSize] = React.useState("just-me");

  const [selectedPlan, setSelectedPlan] = React.useState("pro");

  const [invites, setInvites] = React.useState<string[]>([""]);

  const handleConnect = async () => {
    setConnecting(true);
    await sleep(1100);
    setConnecting(false);
    setConnected(true);
  };

  const goNext = () => setStep((s) => Math.min(LAST_STEP, s + 1));
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const handleSkipAll = () => {
    updateUser({ onboarded: true });
    toast.info("Setup skipped — you can finish this anytime from Settings.");
    navigate("/app", { replace: true });
  };

  const handleFinish = () => {
    const plan = plans.find((p) => p.id === selectedPlan);
    updateUser({
      onboarded: true,
      company: company || user?.company || "",
      plan: (plan?.name ?? "Pro") as "Starter" | "Pro" | "Scale",
    });
    toast.success("Welcome to Linkziy!");
    navigate("/app", { replace: true });
  };

  const updateInvite = (i: number, value: string) => {
    setInvites((prev) => prev.map((v, idx) => (idx === i ? value : v)));
  };
  const addInviteRow = () => setInvites((prev) => (prev.length >= 5 ? prev : [...prev, ""]));
  const removeInviteRow = (i: number) => setInvites((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AmbientBlobs />

      <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">Linkziy</span>
        </div>
        {step < LAST_STEP && (
          <button onClick={handleSkipAll} className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Skip setup
          </button>
        )}
      </header>

      <div className="relative z-10 mx-auto mb-2 flex max-w-md items-center justify-center gap-1 px-6 sm:mb-4">
        {STEP_LABELS.map((label, i) => (
          <React.Fragment key={label}>
            <div
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.72rem] font-semibold transition-colors",
                i < step
                  ? "bg-accent text-[#0a0b10]"
                  : i === step
                    ? "bg-primary text-white"
                    : "bg-white/10 text-muted-foreground"
              )}
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div className={cn("h-px w-6 sm:w-10", i < step ? "bg-accent/60" : "bg-white/10")} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[62vh] max-w-xl flex-col justify-center px-6 py-8 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 && (
              <StepConnect connecting={connecting} connected={connected} onConnect={handleConnect} userName={user?.name} />
            )}
            {step === 1 && <StepUseCase value={useCase} onChange={setUseCase} />}
            {step === 2 && (
              <StepCompany company={company} setCompany={setCompany} teamSize={teamSize} setTeamSize={setTeamSize} />
            )}
            {step === 3 && <StepPlan selected={selectedPlan} onSelect={setSelectedPlan} />}
            {step === 4 && (
              <StepInvites invites={invites} onChange={updateInvite} onAdd={addInviteRow} onRemove={removeInviteRow} />
            )}
            {step === 5 && <StepDone name={user?.name} onFinish={handleFinish} />}
          </motion.div>
        </AnimatePresence>

        {step < LAST_STEP && (
          <div className="mt-8 flex items-center justify-between">
            <Button variant="ghost" onClick={goBack} className={step === 0 ? "invisible" : ""}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button onClick={goNext} disabled={step === 1 && !useCase}>
              Continue <ArrowRight className="h-4 w-4 opacity-75" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function StepConnect({
  connecting,
  connected,
  onConnect,
  userName,
}: {
  connecting: boolean;
  connected: boolean;
  onConnect: () => void;
  userName?: string;
}) {
  return (
    <div className="text-center">
      <h1 className="text-[1.9rem] font-semibold tracking-[-0.02em]">
        Welcome{userName ? `, ${userName.split(" ")[0]}` : ""} 👋
      </h1>
      <p className="mt-2 text-muted-foreground">Let's connect your LinkedIn account to power both engines.</p>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        {!connected ? (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a66c2]/15 text-[#0a66c2]">
              <Linkedin className="h-6 w-6" />
            </div>
            <p className="mb-5 text-sm text-muted-foreground">
              We'll open a secure LinkedIn login. Linkziy never stores your password.
            </p>
            <Button onClick={onConnect} loading={connecting} className="w-full">
              {!connecting && (
                <>
                  <Linkedin className="h-4 w-4" /> Connect LinkedIn
                </>
              )}
            </Button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent-light">
              <Check className="h-6 w-6" strokeWidth={2.5} />
            </div>
            <p className="text-sm font-medium text-foreground">LinkedIn connected</p>
            <p className="text-xs text-muted-foreground-2">You can add more accounts later from Settings.</p>
          </div>
        )}
      </div>
      {!connected && <p className="mt-4 text-xs text-muted-foreground-2">You can also connect later — just hit Continue.</p>}
    </div>
  );
}

function StepUseCase({ value, onChange }: { value: string | null; onChange: (v: string) => void }) {
  return (
    <div>
      <h1 className="text-center text-[1.7rem] font-semibold tracking-[-0.02em]">What best describes you?</h1>
      <p className="mt-2 text-center text-muted-foreground">We'll tailor your dashboard around this.</p>
      <div className="mt-7 grid grid-cols-2 gap-3">
        {USE_CASES.map((u) => (
          <button
            key={u.id}
            onClick={() => onChange(u.id)}
            className={cn(
              "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors",
              value === u.id ? "border-primary/40 bg-primary-soft" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
            )}
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg",
                value === u.id ? "bg-primary text-white" : "bg-white/[0.06] text-muted-foreground"
              )}
            >
              <u.icon className="h-4.5 w-4.5" />
            </span>
            <span className="text-[0.9rem] font-semibold text-foreground">{u.label}</span>
            <span className="text-xs text-muted-foreground-2">{u.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepCompany({
  company,
  setCompany,
  teamSize,
  setTeamSize,
}: {
  company: string;
  setCompany: (v: string) => void;
  teamSize: string;
  setTeamSize: (v: string) => void;
}) {
  return (
    <div>
      <h1 className="text-center text-[1.7rem] font-semibold tracking-[-0.02em]">Tell us about your company</h1>
      <p className="mt-2 text-center text-muted-foreground">This helps us set sensible defaults for your workspace.</p>
      <div className="mt-7 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="ob-company">Company name</Label>
          <Input
            id="ob-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Northpeak"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Team size</Label>
          <Select value={teamSize} onValueChange={setTeamSize}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="just-me">Just me</SelectItem>
              <SelectItem value="2-10">2–10 people</SelectItem>
              <SelectItem value="11-50">11–50 people</SelectItem>
              <SelectItem value="51-200">51–200 people</SelectItem>
              <SelectItem value="200+">200+ people</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

function StepPlan({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div>
      <h1 className="text-center text-[1.7rem] font-semibold tracking-[-0.02em]">Choose your plan</h1>
      <p className="mt-2 text-center text-muted-foreground">Start on a 14-day free trial. Switch or cancel anytime.</p>
      <div className="mt-7 flex flex-col gap-3">
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => onSelect(plan.id)}
            className={cn(
              "flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors",
              selected === plan.id ? "border-primary/40 bg-primary-soft" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
            )}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[0.95rem] font-semibold text-foreground">{plan.name}</span>
                {plan.featured && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[0.62rem] font-bold text-white">
                    RECOMMENDED
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground-2">{plan.tagline}</p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-[1.1rem] font-semibold text-foreground">
                ${plan.monthly}
                <span className="text-xs text-muted-foreground-2">/mo</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepInvites({
  invites,
  onChange,
  onAdd,
  onRemove,
}: {
  invites: string[];
  onChange: (i: number, v: string) => void;
  onAdd: () => void;
  onRemove: (i: number) => void;
}) {
  return (
    <div>
      <h1 className="text-center text-[1.7rem] font-semibold tracking-[-0.02em]">Invite your team</h1>
      <p className="mt-2 text-center text-muted-foreground">
        Optional — you can always invite people later from Team settings.
      </p>
      <div className="mt-7 flex flex-col gap-2.5">
        {invites.map((email, i) => (
          <div key={i} className="flex items-center gap-2">
            <Input
              value={email}
              onChange={(e) => onChange(i, e.target.value)}
              placeholder="teammate@company.com"
              type="email"
            />
            {invites.length > 1 && (
              <button onClick={() => onRemove(i)} className="text-muted-foreground hover:text-foreground" aria-label="Remove">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
        {invites.length < 5 && (
          <button onClick={onAdd} className="flex items-center gap-1.5 self-start text-sm font-medium text-primary-light hover:underline">
            <Plus className="h-3.5 w-3.5" /> Add another
          </button>
        )}
      </div>
    </div>
  );
}

function StepDone({ name, onFinish }: { name?: string; onFinish: () => void }) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8a6bff] to-[#36e2b4]"
      >
        <PartyPopper className="h-7 w-7 text-white" />
      </motion.div>
      <h1 className="text-[1.9rem] font-semibold tracking-[-0.02em]">
        You're all set{name ? `, ${name.split(" ")[0]}` : ""}!
      </h1>
      <p className="mt-2 text-muted-foreground">Your workspace is ready. Let's start building pipeline.</p>
      <Button onClick={onFinish} size="lg" className="mt-8">
        Go to dashboard <ArrowRight className="h-4 w-4 opacity-75" />
      </Button>
    </div>
  );
}
