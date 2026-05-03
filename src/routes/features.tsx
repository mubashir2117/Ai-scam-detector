import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScanSearch, Eye, Users, MessageSquare, Mic, TrendingUp, Globe, Shield, ArrowRight } from "lucide-react";

const features = [
  { icon: ScanSearch, title: "AI Scam Detection", desc: "Comprehensive fraud analysis on listings, descriptions, prices, and seller behavior using Google Gemini." },
  { icon: Eye, title: "Reverse Image Analysis", desc: "Detects duplicate images, AI-generated photos, and stolen product pictures across marketplaces." },
  { icon: Users, title: "Seller Trust Score", desc: "Account age, posting cadence, contact consistency, and social signals merged into a single score." },
  { icon: MessageSquare, title: "WhatsApp Chat Analysis", desc: "Upload chat screenshots — we OCR them and flag pressure tactics, payment scams, delivery cons." },
  { icon: Mic, title: "Voice Scam Detection", desc: "Submit a call recording. Transcription and intent analysis catch impersonation and OTP scams." },
  { icon: TrendingUp, title: "Price Intelligence", desc: "Price benchmarking against regional averages exposes unrealistic discounts before you bite." },
  { icon: Globe, title: "Pakistan-Focused", desc: "Tuned for OLX, Daraz, Facebook Marketplace, Instagram Shops, WhatsApp sellers — in English & Urdu." },
  { icon: Shield, title: "Community Reports", desc: "Browse a growing library of verified scammers reported by other users." },
];

export const Route = createFileRoute("/features")({
  head: () => ({ meta: [{ title: "Features – ScamShield AI" }, { name: "description", content: "Eight AI fraud-detection modules running in parallel." }] }),
  component: Features,
});

function Features() {
  return (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Features</p>
          <h1 className="font-display text-5xl font-bold mt-2">Everything you need to shop safely</h1>
          <p className="mt-4 text-muted-foreground">Eight modules. One report. Built for the way Pakistanis actually buy online.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {features.map((f) => (
            <Card key={f.title} className="p-7 hover:shadow-glow transition-all">
              <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow mb-4"><f.icon className="h-5 w-5 text-primary-foreground" /></div>
              <h3 className="font-display text-xl font-bold">{f.title}</h3>
              <p className="text-muted-foreground mt-2">{f.desc}</p>
            </Card>
          ))}
        </div>
        <div className="text-center mt-14">
          <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
            <Link to="/login">Try it free <ArrowRight className="h-4 w-4 ml-1" /></Link>
          </Button>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
