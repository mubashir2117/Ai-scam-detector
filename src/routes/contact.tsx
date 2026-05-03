import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact – ScamShield AI" }] }),
  component: Contact,
});

function Contact() {
  const [busy, setBusy] = useState(false);
  function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    setTimeout(() => { setBusy(false); toast.success("Message sent! We'll reply within 24h."); (e.target as HTMLFormElement).reset(); }, 800);
  }
  return (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-6 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Contact</p>
          <h1 className="font-display text-4xl font-bold mt-2">Talk to us</h1>
          <p className="mt-4 text-muted-foreground">Got scammed? Want to partner? Reach out — we read every message.</p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" />hello@scamshield.pk</div>
            <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" />+92 300 0000000</div>
            <div className="flex items-center gap-3"><MessageSquare className="h-4 w-4 text-primary" />WhatsApp support</div>
          </div>
        </div>
        <Card className="p-6 shadow-elegant">
          <form onSubmit={submit} className="space-y-4">
            <div><Label htmlFor="n">Name</Label><Input id="n" required /></div>
            <div><Label htmlFor="e">Email</Label><Input id="e" type="email" required /></div>
            <div><Label htmlFor="m">Message</Label><Textarea id="m" rows={5} required /></div>
            <Button type="submit" disabled={busy} className="w-full bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">{busy ? "Sending..." : "Send"}</Button>
          </form>
        </Card>
      </section>
      <SiteFooter />
    </div>
  );
}
