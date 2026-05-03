import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Analyzer } from "@/components/analyzer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Eye, ScanSearch, MessageSquare, Mic, Users, TrendingUp, Globe, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({ component: Index });

const features = [
  { icon: ScanSearch, title: "AI Scam Detection", desc: "Instant fraud analysis on listings, descriptions, and prices using Google Gemini." },
  { icon: Eye, title: "Reverse Image Analysis", desc: "Detect duplicate, AI-generated, or stolen product images with metadata checks." },
  { icon: Users, title: "Seller Trust Score", desc: "Profile age, posting patterns, and contact consistency scored automatically." },
  { icon: MessageSquare, title: "WhatsApp Chat Analysis", desc: "OCR your chat screenshots — we flag pressure tactics and payment scams." },
  { icon: Mic, title: "Voice Scam Detection", desc: "Upload a call recording. We transcribe and detect scam scripts in Urdu/English." },
  { icon: TrendingUp, title: "Price Intelligence", desc: "Compare against market price; expose unrealistic discounts and fake deals." },
  { icon: Globe, title: "Pakistan-Focused", desc: "Trained for OLX, Daraz, Facebook Marketplace, Instagram & WhatsApp scams." },
  { icon: Shield, title: "Community Reports", desc: "Browse verified scammer reports submitted by thousands of users." },
];

function Index() {
  return (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-6">
              <Sparkles className="h-3 w-3 text-primary" />
              Powered by Google Gemini · Trusted in Pakistan
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Detect online scams <span className="text-gradient">before you lose money.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              AI-powered protection for OLX, Daraz, Facebook Marketplace, Instagram, and WhatsApp sellers across Pakistan. Analyze listings, chats, and voice calls in under 10 seconds.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
                <Link to="/login">Analyze now <ArrowRight className="h-4 w-4 ml-1" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#demo">Try the demo</a>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <Stat value="100K+" label="Listings analyzed" />
              <Stat value="95%" label="Detection accuracy" />
              <Stat value="<10s" label="Avg. response" />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-primary blur-3xl opacity-20 rounded-full" aria-hidden />
            <img src={heroImg} alt="ScamShield AI fraud detection shield" width={1920} height={1080} className="relative rounded-2xl shadow-elegant border" />
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Features</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">A complete fraud-detection toolkit</h2>
          <p className="mt-4 text-muted-foreground">Eight AI modules running in parallel on every analysis. One report you can trust.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <Card key={f.title} className="p-6 hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border bg-card/80">
              <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow mb-4">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-7xl px-6 py-24 border-t">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Live demo</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">Try it now</h2>
          <p className="mt-4 text-muted-foreground">Paste any suspicious listing, screenshot, or call recording. Get a forensic report instantly.</p>
        </div>
        <Analyzer />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 border-t">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider">How it works</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">From suspicious to safe in seconds.</h2>
            <ol className="mt-8 space-y-5">
              {[
                "Paste a URL, listing text, screenshot, or upload a voice recording.",
                "Our AI runs 8 fraud-detection modules in parallel.",
                "Get a forensic report with red flags, score, and safe-buying tips.",
                "Save reports, build a watchlist, and share with the community.",
              ].map((s, i) => (
                <li key={i} className="flex gap-4">
                  <div className="flex-none h-8 w-8 rounded-full bg-gradient-primary text-primary-foreground font-semibold flex items-center justify-center text-sm shadow-glow">{i + 1}</div>
                  <p className="pt-1">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <Card className="p-8 bg-card/60 glass shadow-elegant">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Sample report</span>
              <span className="text-xs text-muted-foreground">2.4s</span>
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">"iPhone 15 Pro Max — only Rs 45,000, urgent sale"</h3>
            <div className="space-y-3">
              {[
                "Price 84% below market average",
                "Seller account created 3 days ago",
                "Demands JazzCash advance before delivery",
                "Same images posted on 4 other listings",
              ].map((r, i) => (
                <div key={i} className="flex items-start gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-destructive mt-0.5 flex-none" />{r}</div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Card className="p-12 text-center bg-gradient-primary text-primary-foreground shadow-glow border-0">
          <h2 className="font-display text-4xl md:text-5xl font-bold">Don't get scammed. Get ScamShield.</h2>
          <p className="mt-4 opacity-90 max-w-xl mx-auto">Join thousands of Pakistanis using AI to shop safely online.</p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link to="/login">Start free <ArrowRight className="h-4 w-4 ml-1" /></Link>
          </Button>
        </Card>
      </section>

      <SiteFooter />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-gradient">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
