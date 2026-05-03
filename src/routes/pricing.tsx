import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing – ScamShield AI" }, { name: "description", content: "Simple plans for individuals, businesses, and enterprises. Start free." }] }),
  component: Pricing,
});

const plans = [
  { name: "Free", price: "Rs 0", period: "/forever", features: ["10 analyses / month", "Text & URL analysis", "Community scam reports", "Email support"], cta: "Start free" },
  { name: "Pro", price: "Rs 499", period: "/month", featured: true, features: ["500 analyses / month", "Screenshot & voice analysis", "Watchlist & saved reports", "Priority AI processing", "WhatsApp scam alerts"], cta: "Go Pro" },
  { name: "Business", price: "Rs 2,499", period: "/month", features: ["5,000 analyses / month", "Team accounts (5 seats)", "API access", "Custom integrations", "Dedicated support"], cta: "Start business" },
  { name: "Enterprise", price: "Custom", period: "", features: ["Unlimited analyses", "White-label solution", "On-premise deployment", "SLA & compliance", "24/7 phone support"], cta: "Contact sales" },
];

function Pricing() {
  return (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Pricing</p>
          <h1 className="font-display text-5xl font-bold mt-2">Simple, honest pricing</h1>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade as you scale. Cancel anytime.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p) => (
            <Card key={p.name} className={`p-6 flex flex-col ${p.featured ? "border-primary shadow-glow ring-1 ring-primary/30" : "shadow-elegant"}`}>
              {p.featured && <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Most popular</div>}
              <h3 className="font-display text-xl font-bold">{p.name}</h3>
              <div className="mt-3 mb-5"><span className="font-display text-4xl font-bold">{p.price}</span><span className="text-muted-foreground text-sm">{p.period}</span></div>
              <ul className="space-y-2.5 text-sm flex-1">
                {p.features.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-success flex-none mt-0.5" />{f}</li>)}
              </ul>
              <Button asChild className={`mt-6 ${p.featured ? "bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90" : ""}`} variant={p.featured ? "default" : "outline"}>
                <Link to="/login">{p.cta}</Link>
              </Button>
            </Card>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-8">Pakistan-friendly payments: JazzCash, Easypaisa, Stripe, bank transfer.</p>
      </section>
      <SiteFooter />
    </div>
  );
}
