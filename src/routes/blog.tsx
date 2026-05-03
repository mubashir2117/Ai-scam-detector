import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const posts = [
  { slug: "olx-jazzcash-advance-scam", title: "The OLX JazzCash advance scam — how it works in 2026", excerpt: "Sellers demand a small advance payment via JazzCash 'to confirm' your booking. Here's why it's almost always a scam.", date: "Apr 24, 2026" },
  { slug: "fake-army-officer-deals", title: "Why 'army officer transfer sales' are red flags on OLX", excerpt: "Impersonation of military personnel is one of Pakistan's most common scam scripts. Spot it instantly.", date: "Apr 18, 2026" },
  { slug: "whatsapp-otp-scam", title: "WhatsApp OTP scam: protect your account in 60 seconds", excerpt: "If a 'friend' asks you to forward a code, your account is being stolen. A practical guide.", date: "Apr 10, 2026" },
  { slug: "fake-daraz-delivery-sms", title: "Fake Daraz delivery SMS — the 'Rs 50 fee' trap", excerpt: "A short SMS, a small fee, a phishing site. Inside one of the fastest-growing scams in Pakistan.", date: "Apr 02, 2026" },
];

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title: "Scam Alerts & Buying Guides – ScamShield AI Blog" }, { name: "description", content: "Latest scam alerts, marketplace safety tips, and buying guides for Pakistan." }] }),
  component: Blog,
});

function Blog() {
  return (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Blog</p>
          <h1 className="font-display text-5xl font-bold mt-2">Scam alerts & buying guides</h1>
          <p className="mt-4 text-muted-foreground">Stay one step ahead of fraudsters in Pakistan's online marketplaces.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {posts.map((p) => (
            <Link key={p.slug} to="/blog" className="group">
              <Card className="p-6 h-full hover:shadow-glow transition-all">
                <div className="text-xs text-muted-foreground flex items-center gap-1.5"><Calendar className="h-3 w-3" />{p.date}</div>
                <h2 className="font-display text-xl font-bold mt-3 group-hover:text-primary transition-colors">{p.title}</h2>
                <p className="text-muted-foreground mt-2 text-sm">{p.excerpt}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
