import { cn } from "@/lib/utils";
import { ShieldCheck, ShieldAlert, AlertTriangle, ShieldX } from "lucide-react";

type Level = "safe" | "caution" | "suspicious" | "dangerous";

const cfg: Record<Level, { label: string; bg: string; text: string; ring: string; icon: typeof ShieldCheck }> = {
  safe: { label: "Safe", bg: "bg-success/10", text: "text-success", ring: "ring-success/30", icon: ShieldCheck },
  caution: { label: "Caution", bg: "bg-warning/10", text: "text-warning", ring: "ring-warning/30", icon: AlertTriangle },
  suspicious: { label: "Suspicious", bg: "bg-warning/15", text: "text-warning", ring: "ring-warning/40", icon: ShieldAlert },
  dangerous: { label: "Dangerous", bg: "bg-destructive/10", text: "text-destructive", ring: "ring-destructive/30", icon: ShieldX },
};

export function RiskBadge({ level, score, large }: { level: Level; score?: number; large?: boolean }) {
  const c = cfg[level];
  const Icon = c.icon;
  return (
    <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 font-medium", c.bg, c.text, c.ring, large && "text-base px-4 py-2")}>
      <Icon className={large ? "h-5 w-5" : "h-3.5 w-3.5"} />
      <span>{c.label}{score !== undefined && ` · ${score}`}</span>
    </div>
  );
}

export function ScoreMeter({ score, level }: { score: number; level: Level }) {
  const c = cfg[level];
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-muted-foreground">Scam probability</span>
        <span className={cn("font-display font-bold text-3xl", c.text)}>{score}<span className="text-sm font-normal text-muted-foreground">/100</span></span>
      </div>
      <div className="h-3 rounded-full bg-muted overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-700",
            level === "safe" && "bg-success",
            level === "caution" && "bg-warning",
            level === "suspicious" && "bg-warning",
            level === "dangerous" && "bg-destructive",
          )}
          style={{ width: `${Math.max(4, score)}%` }}
        />
      </div>
    </div>
  );
}
