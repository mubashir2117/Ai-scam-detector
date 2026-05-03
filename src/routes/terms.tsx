import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service – ScamShield AI" }] }),
  component: () => (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <article className="prose dark:prose-invert mx-auto max-w-3xl px-6 py-20">
        <h1 className="font-display text-4xl font-bold">Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: May 2026</p>
        <p>By using ScamShield AI, you agree to these terms. The service provides AI-assisted fraud analysis as guidance — always use your own judgment before sending money or sharing personal information.</p>
        <h2 className="font-display text-2xl font-bold mt-8">Acceptable use</h2>
        <p>Don't abuse the service, don't upload illegal content, don't reverse-engineer our AI.</p>
        <h2 className="font-display text-2xl font-bold mt-8">No warranty</h2>
        <p>AI predictions can be wrong. ScamShield AI is provided "as is" without warranty.</p>
        <h2 className="font-display text-2xl font-bold mt-8">Liability</h2>
        <p>We are not liable for losses resulting from acting on or ignoring any AI analysis.</p>
      </article>
      <SiteFooter />
    </div>
  ),
});
