import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Sidebar from "@/components/Sidebar";
import { toast } from "sonner";

const AIGenerate = () => {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState<{ question: string; options: string[] } | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    // Simulate AI generation (will be replaced with Lovable AI)
    setTimeout(() => {
      setGenerated({
        question: `What is the most impactful aspect of ${topic} in today's world?`,
        options: [
          `Innovation in ${topic}`,
          `Accessibility of ${topic}`,
          `Economic impact of ${topic}`,
          `Future potential of ${topic}`,
        ],
      });
      setLoading(false);
      toast.success("Poll generated!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-60 p-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-secondary" />
            <h1 className="font-display text-2xl font-bold text-foreground">AI Poll Generator</h1>
          </div>
          <p className="text-sm text-muted-foreground mb-8">Enter a topic and let AI create the perfect poll</p>

          <form onSubmit={handleGenerate} className="space-y-4 mb-8">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., Climate change, AI in education, Space exploration..."
                value={topic}
                onChange={e => setTopic(e.target.value)}
              />
            </div>
            <Button type="submit" variant="ai" size="lg" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-1" />
                  Generate Poll
                </>
              )}
            </Button>
          </form>

          {generated && (
            <motion.div
              className="bg-card border border-border rounded-xl p-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-display font-semibold text-foreground mb-4">{generated.question}</h2>
              <div className="space-y-2 mb-6">
                {generated.options.map((opt, i) => (
                  <div key={i} className="px-4 py-3 rounded-lg border border-border text-sm text-foreground">
                    {opt}
                  </div>
                ))}
              </div>
              <Button variant="hero" className="w-full">
                Use This Poll
              </Button>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default AIGenerate;
