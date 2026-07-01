import * as React from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { CreditCard, Download, Check, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { plans } from "@/data/plans";
import { planComparison } from "@/data/plan-comparison";
import { invoices } from "@/data/workspace";
import { cn, sleep } from "@/lib/utils";
import { useAuth, type AuthUser } from "@/context/auth-context";

const invoiceStatusVariant: Record<string, "accent" | "warning" | "destructive"> = {
  Paid: "accent",
  Pending: "warning",
  Failed: "destructive",
};

// Same source of truth as the Pricing page's comparison table, so Billing
// never drifts out of sync with what's advertised publicly.
function comparisonValue(label: string, planIndex: number): string {
  for (const cat of planComparison) {
    const row = cat.rows.find((r) => r.label === label);
    if (row) {
      const v = row.values[planIndex];
      return typeof v === "boolean" ? (v ? "Included" : "—") : v;
    }
  }
  return "—";
}

const creditUsageMock: Record<string, { used: number; max: number | null }> = {
  starter: { used: 210, max: 300 },
  pro: { used: 800, max: 1000 },
  scale: { used: 0, max: null }, // null = unlimited
};

export function BillingPage() {
  const { user, updateUser } = useAuth();
  const [currentPlanId, setCurrentPlanId] = React.useState(
    () => plans.find((p) => p.name === user?.plan)?.id ?? "pro"
  );
  const [switching, setSwitching] = React.useState<string | null>(null);

  const planIndex = Math.max(0, plans.findIndex((p) => p.id === currentPlanId));
  const currentPlan = plans[planIndex];
  const usage = creditUsageMock[currentPlanId] ?? creditUsageMock.pro;

  const handleSwitch = async (planId: string) => {
    setSwitching(planId);
    await sleep(800);
    setCurrentPlanId(planId);
    const plan = plans.find((p) => p.id === planId);
    if (plan) updateUser({ plan: plan.name as AuthUser["plan"] });
    setSwitching(null);
    toast.success(`Switched to the ${plan?.name} plan`);
  };

  const quickStats: [string, string][] = [
    [comparisonValue("LinkedIn accounts", planIndex), "LinkedIn accounts"],
    [comparisonValue("Team seats", planIndex), "Team seats"],
    [comparisonValue("AI credits / month", planIndex), "AI credits / mo"],
    [`$${currentPlan?.monthly ?? 0}`, "Per month"],
  ];

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div>
        <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Billing</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your subscription, payment method, and invoices.</p>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Current plan</CardTitle>
            <CardDescription>Your subscription renews on July 1, 2026.</CardDescription>
          </div>
          <Badge variant="primary">{currentPlan?.name ?? "Pro"} plan</Badge>
        </CardHeader>
        <CardContent>
          <div className="mb-5 rounded-xl border border-primary/20 bg-primary-soft p-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 font-medium text-primary-light">
                <Sparkles className="h-3.5 w-3.5" /> AI credits
              </span>
              <span className="text-muted-foreground">
                {usage.max === null ? "Unlimited" : `${usage.used} / ${usage.max} used`}
              </span>
            </div>
            {usage.max !== null && <Progress value={(usage.used / usage.max) * 100} />}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {quickStats.map(([value, label]) => (
              <div key={label}>
                <div className="text-lg font-semibold text-foreground">{value}</div>
                <div className="text-xs text-muted-foreground-2">{label}</div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="justify-between gap-2.5">
          <Link to="/pricing#plans" className="flex items-center gap-1 text-sm font-medium text-primary-light hover:underline">
            Compare all plans <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Button variant="secondary">Cancel subscription</Button>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {plans.map((plan) => {
          const isCurrent = plan.id === currentPlanId;
          return (
            <Card key={plan.id} className={cn(isCurrent && "border-primary/40 bg-primary-soft/40")}>
              <CardContent className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[0.95rem] font-semibold text-foreground">{plan.name}</span>
                  {isCurrent && <Badge variant="primary">Current</Badge>}
                </div>
                <div className="mb-4 flex items-baseline gap-1">
                  <span className="text-2xl font-semibold text-foreground">${plan.monthly}</span>
                  <span className="text-xs text-muted-foreground-2">/ mo</span>
                </div>
                <ul className="mb-4 flex flex-col gap-1.5">
                  {plan.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Check className="h-3 w-3 shrink-0 text-accent-light" /> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={isCurrent ? "secondary" : "outline"}
                  size="sm"
                  className="w-full"
                  disabled={isCurrent}
                  loading={switching === plan.id}
                  onClick={() => handleSwitch(plan.id)}
                >
                  {isCurrent ? "Current plan" : "Switch plan"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-14 items-center justify-center rounded-md bg-white/10">
                <CreditCard className="h-4 w-4 text-foreground" />
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">Visa ending in 4242</p>
                <p className="text-xs text-muted-foreground-2">Expires 08/2028</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice history</CardTitle>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Receipt</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-medium text-foreground">{inv.number}</TableCell>
                <TableCell className="text-muted-foreground">{inv.date}</TableCell>
                <TableCell className="text-muted-foreground">{inv.amount}</TableCell>
                <TableCell>
                  <Badge variant={invoiceStatusVariant[inv.status]}>{inv.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <button className="inline-flex items-center gap-1 text-xs font-medium text-primary-light hover:underline">
                    <Download className="h-3 w-3" /> PDF
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
