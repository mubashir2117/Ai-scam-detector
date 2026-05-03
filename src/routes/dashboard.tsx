import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-chrome";
import { Analyzer } from "@/components/analyzer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RiskBadge } from "@/components/risk";
import { Loader2, Sparkles, ShieldCheck, AlertTriangle, BadgeDollarSign, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard – ScamShield AI" }] }),
  component: Dashboard,
});

type Analysis = {
  id: string; title: string | null; scam_score: number;
  risk_level: "safe" | "caution" | "suspicious" | "dangerous";
  input_type: string; created_at: string; explanation: string | null;
};

function Dashboard() {
  const { user, loading } = useAuth();
  const nav = useNavigate();
  const [items, setItems] = useState<Analysis[]>([]);
  const [busy, setBusy] = useState(true);
  const [view, setView] = useState<"home" | "new">("home");

  useEffect(() => { if (!loading && !user) nav({ to: "/login" }); }, [loading, user, nav]);

  async function load() {
    setBusy(true);
    const { data, error } = await supabase.from("analyses").select("id,title,scam_score,risk_level,input_type,created_at,explanation").order("created_at", { ascending: false }).limit(50);
    if (error) toast.error(error.message);
    setItems((data ?? []) as Analysis[]);
    setBusy(false);
  }
  useEffect(() => { if (user) load(); }, [user]);

  async function remove(id: string) {
    const { error } = await supabase.from("analyses").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setItems((p) => p.filter((x) => x.id !== id));
    toast.success("Deleted");
  }

  const total = items.length;
  const scams = items.filter((i) => i.risk_level === "dangerous" || i.risk_level === "suspicious").length;
  const saved = scams * 15000;

  if (loading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Welcome back</h1>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
          <Button onClick={() => setView(view === "new" ? "home" : "new")} className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
            <Sparkles className="h-4 w-4 mr-2" />{view === "new" ? "Back" : "New Analysis"}
          </Button>
        </div>

        {view === "new" ? (
          <Analyzer />
        ) : (
          <>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <StatCard icon={ShieldCheck} label="Total scans" value={total.toString()} />
              <StatCard icon={AlertTriangle} label="Scams detected" value={scams.toString()} />
              <StatCard icon={BadgeDollarSign} label="Estimated savings" value={`Rs ${saved.toLocaleString()}`} />
            </div>

            <Card className="p-6 shadow-elegant">
              <h2 className="font-display text-xl font-semibold mb-4">Recent analyses</h2>
              {busy ? (
                <div className="py-12 flex justify-center"><Loader2 className="animate-spin" /></div>
              ) : items.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  <p>No analyses yet.</p>
                  <Button onClick={() => setView("new")} className="mt-4 bg-gradient-primary text-primary-foreground"><Sparkles className="h-4 w-4 mr-2" />Run your first analysis</Button>
                </div>
              ) : (
                <div className="divide-y">
                  {items.map((it) => (
                    <div key={it.id} className="py-4 flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <RiskBadge level={it.risk_level} score={it.scam_score} />
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">{it.input_type}</span>
                          <span className="text-xs text-muted-foreground">{new Date(it.created_at).toLocaleString()}</span>
                        </div>
                        <p className="font-medium mt-2 truncate">{it.title || "Untitled"}</p>
                        {it.explanation && <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{it.explanation}</p>}
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => remove(it.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </>
        )}
        <div className="text-center mt-10 text-sm text-muted-foreground">
          Need more? <Link to="/pricing" className="text-primary hover:underline">View plans</Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <Card className="p-6 shadow-elegant">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow"><Icon className="h-5 w-5 text-primary-foreground" /></div>
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="font-display text-2xl font-bold">{value}</div>
        </div>
      </div>
    </Card>
  );
}
