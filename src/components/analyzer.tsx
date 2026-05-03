import { useState, type ChangeEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { runAnalysis } from "@/server/analyze.functions";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ScoreMeter, RiskBadge } from "@/components/risk";
import { toast } from "sonner";
import { Loader2, FileText, Image as ImageIcon, User, Mic, Sparkles, CheckCircle2, AlertCircle, Link as LinkIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Result = Awaited<ReturnType<typeof runAnalysis>>;

export function Analyzer({ compact }: { compact?: boolean }) {
  const fn = useServerFn(runAnalysis);
  const { user } = useAuth();
  const [tab, setTab] = useState<"text" | "url" | "screenshot" | "seller" | "voice">("text");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [seller, setSeller] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function uploadFile(f: File): Promise<string> {
    const ext = f.name.split(".").pop() || "bin";
    const path = `${user!.id}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("scam-uploads").upload(path, f);
    if (error) throw error;
    return path;
  }

  async function analyze() {
    if (!user) { toast.error("Please sign in to run analysis"); return; }
    setLoading(true); setResult(null);
    try {
      type Payload = { inputType: "text" | "url" | "screenshot" | "seller" | "voice"; text?: string; url?: string; filePath?: string; title?: string };
      let payload: Payload;
      if (tab === "text") {
        if (!text.trim()) throw new Error("Paste a listing description");
        payload = { inputType: "text", text };
      } else if (tab === "url") {
        if (!url.trim()) throw new Error("Enter a URL");
        payload = { inputType: "url", url };
      } else if (tab === "seller") {
        if (!seller.trim()) throw new Error("Enter seller info");
        payload = { inputType: "seller", text: seller };
      } else if (tab === "screenshot") {
        if (!file) throw new Error("Upload a screenshot");
        const path = await uploadFile(file);
        payload = { inputType: "screenshot", filePath: path };
      } else {
        if (!file) throw new Error("Upload a voice recording");
        const path = await uploadFile(file);
        payload = { inputType: "voice", filePath: path };
      }
      const data = await fn({ data: payload });
      setResult(data);
      toast.success("Analysis complete");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  const onFile = (e: ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] ?? null);

  return (
    <div className={compact ? "" : "grid lg:grid-cols-2 gap-6"}>
      <Card className="p-6 shadow-elegant">
        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList className="grid grid-cols-5 w-full">
            <TabsTrigger value="text"><FileText className="h-4 w-4 mr-1" />Text</TabsTrigger>
            <TabsTrigger value="url"><LinkIcon className="h-4 w-4 mr-1" />URL</TabsTrigger>
            <TabsTrigger value="seller"><User className="h-4 w-4 mr-1" />Seller</TabsTrigger>
            <TabsTrigger value="screenshot"><ImageIcon className="h-4 w-4 mr-1" />Image</TabsTrigger>
            <TabsTrigger value="voice"><Mic className="h-4 w-4 mr-1" />Voice</TabsTrigger>
          </TabsList>
          <TabsContent value="text" className="mt-4">
            <Textarea rows={8} placeholder="Paste the listing description, chat message, or marketplace ad here..." value={text} onChange={(e) => setText(e.target.value)} />
          </TabsContent>
          <TabsContent value="url" className="mt-4">
            <Input placeholder="https://www.olx.com.pk/item/..." value={url} onChange={(e) => setUrl(e.target.value)} />
            <p className="text-xs text-muted-foreground mt-2">Paste an OLX, Daraz, Facebook, or Instagram listing URL.</p>
          </TabsContent>
          <TabsContent value="seller" className="mt-4">
            <Textarea rows={6} placeholder="Seller name, handle, profile bio, account age, contact info, posting history..." value={seller} onChange={(e) => setSeller(e.target.value)} />
          </TabsContent>
          <TabsContent value="screenshot" className="mt-4">
            <Input type="file" accept="image/*" onChange={onFile} />
            <p className="text-xs text-muted-foreground mt-2">Upload a WhatsApp chat or marketplace listing screenshot.</p>
          </TabsContent>
          <TabsContent value="voice" className="mt-4">
            <Input type="file" accept="audio/*" onChange={onFile} />
            <p className="text-xs text-muted-foreground mt-2">Upload a recorded scam call (mp3, m4a, webm).</p>
          </TabsContent>
        </Tabs>
        <Button onClick={analyze} disabled={loading} size="lg" className="w-full mt-5 bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
          {loading ? "Analyzing..." : user ? "Analyze with AI" : "Sign in to analyze"}
        </Button>
        {!user && (
          <p className="text-xs text-center text-muted-foreground mt-2">
            <Link to="/login" className="text-primary hover:underline">Create a free account</Link> to start.
          </p>
        )}
      </Card>

      <Card className={`p-6 shadow-elegant ${compact ? "mt-6" : ""}`}>
        {!result && !loading && (
          <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center text-muted-foreground">
            <Sparkles className="h-10 w-10 mb-3 text-primary/50" />
            <p className="font-medium text-foreground">Your AI scam report will appear here</p>
            <p className="text-sm mt-1">Powered by Google Gemini · &lt;10s analysis</p>
          </div>
        )}
        {loading && (
          <div className="h-full min-h-[320px] flex flex-col items-center justify-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary mb-3" />
            <p className="text-sm text-muted-foreground">Running fraud detection modules...</p>
          </div>
        )}
        {result && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <RiskBadge level={result.risk_level} large />
              <span className="text-xs text-muted-foreground">Confidence: {result.confidence}%</span>
            </div>
            <ScoreMeter score={result.scam_probability} level={result.risk_level} />
            <p className="text-sm leading-relaxed">{result.explanation}</p>

            {result.red_flags.length > 0 && (
              <div>
                <h4 className="font-medium mb-2 text-sm flex items-center gap-2"><AlertCircle className="h-4 w-4 text-destructive" />Red flags</h4>
                <ul className="space-y-1.5 text-sm">
                  {result.red_flags.map((f, i) => (
                    <li key={i} className="flex gap-2"><span className="text-destructive">•</span>{f}</li>
                  ))}
                </ul>
              </div>
            )}
            {result.recommendations.length > 0 && (
              <div>
                <h4 className="font-medium mb-2 text-sm flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" />Recommendations</h4>
                <ul className="space-y-1.5 text-sm">
                  {result.recommendations.map((r, i) => (
                    <li key={i} className="flex gap-2"><span className="text-success">•</span>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
