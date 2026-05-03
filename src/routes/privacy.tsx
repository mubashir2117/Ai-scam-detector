import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy – ScamShield AI" }] }),
  component: () => (
    <div className="min-h-screen bg-mesh">
      <SiteHeader />
      <article className="prose dark:prose-invert mx-auto max-w-3xl px-6 py-20">
        <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: May 2026</p>
        <p>ScamShield AI respects your privacy. We process the inputs you submit (text, screenshots, recordings) only to perform fraud analysis. Your data is encrypted in transit and at rest. We do not sell your data to third parties.</p>
        <h2 className="font-display text-2xl font-bold mt-8">What we collect</h2>
        <p>Account email, analysis history, and uploaded files. Files are stored privately and accessible only to you.</p>
        <h2 className="font-display text-2xl font-bold mt-8">AI processing</h2>
        <p>Inputs are sent to Google Gemini via Lovable AI Gateway for analysis. They are not used to train third-party models.</p>
        <h2 className="font-display text-2xl font-bold mt-8">Your rights</h2>
        <p>You can delete your data anytime from your dashboard or by emailing hello@scamshield.pk.</p>
      </article>
      <SiteFooter />
    </div>
  ),
});
