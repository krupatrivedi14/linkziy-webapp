import * as React from "react";
import { toast } from "sonner";
import { Search, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { integrations as seedIntegrations } from "@/data/workspace";
import { cn, sleep } from "@/lib/utils";

const categories = ["All", "CRM", "Sourcing", "Scheduling", "Notifications", "Automation", "Email"];

export function IntegrationsPage() {
  const [items, setItems] = React.useState(seedIntegrations);
  const [category, setCategory] = React.useState("All");
  const [search, setSearch] = React.useState("");
  const [loadingId, setLoadingId] = React.useState<string | null>(null);

  const filtered = items.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      i.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleConnect = async (id: string) => {
    setLoadingId(id);
    await sleep(700);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i)));
    setLoadingId(null);
    const item = items.find((i) => i.id === id);
    toast.success(item?.connected ? `Disconnected ${item.name}` : `Connected ${item?.name}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Integrations</h1>
        <p className="mt-1 text-sm text-muted-foreground">Connect the tools your team already uses.</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="flex-wrap">
            {categories.map((c) => (
              <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search integrations…" className="pl-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((integration) => (
          <Card key={integration.id} className={cn(integration.connected && "border-accent/25")}>
            <CardContent className="p-5">
              <div className="mb-4 flex items-start justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold"
                  style={{ background: `${integration.color}22`, color: integration.color }}
                >
                  {integration.name[0]}
                </span>
                {integration.connected && (
                  <Badge variant="accent" className="gap-1">
                    <Check className="h-3 w-3" /> Connected
                  </Badge>
                )}
              </div>
              <h3 className="mb-1 text-[0.94rem] font-semibold text-foreground">{integration.name}</h3>
              <p className="mb-4 text-[0.82rem] leading-relaxed text-muted-foreground">{integration.description}</p>
              <Button
                variant={integration.connected ? "secondary" : "outline"}
                size="sm"
                className="w-full"
                loading={loadingId === integration.id}
                onClick={() => toggleConnect(integration.id)}
              >
                {integration.connected ? "Disconnect" : "Connect"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center text-sm text-muted-foreground">
          No integrations match your search.
        </div>
      )}
    </div>
  );
}
