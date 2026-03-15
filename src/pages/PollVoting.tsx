import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import VoteOption from "@/components/VoteOption";
import PollChart from "@/components/PollChart";
import { toast } from "sonner";

const mockPoll = {
  id: "1",
  question: "What's the best programming language for beginners in 2026?",
  options: [
    { label: "Python", votes: 542 },
    { label: "JavaScript", votes: 389 },
    { label: "Go", votes: 198 },
    { label: "Rust", votes: 155 },
  ],
};

const PollVoting = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [poll, setPoll] = useState(mockPoll);

  const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);

  const handleVote = () => {
    if (selectedIndex === null) return;
    const updated = { ...poll };
    updated.options = updated.options.map((o, i) =>
      i === selectedIndex ? { ...o, votes: o.votes + 1 } : o
    );
    setPoll(updated);
    setHasVoted(true);
    toast.success("Vote cast!");
  };

  const chartData = poll.options.map(o => ({ name: o.label, value: o.votes }));

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <motion.div
        className="w-full max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-card border border-border rounded-2xl p-8">
          <h1 className="font-display text-xl font-bold text-foreground mb-1">{poll.question}</h1>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
            <Users className="w-3.5 h-3.5" />
            <span>{(totalVotes + (hasVoted ? 0 : 0)).toLocaleString()} votes</span>
          </div>

          <div className="space-y-3 mb-6">
            {poll.options.map((option, i) => (
              <VoteOption
                key={i}
                index={i}
                label={option.label}
                votes={option.votes}
                totalVotes={totalVotes}
                isSelected={selectedIndex === i}
                onVote={() => !hasVoted && setSelectedIndex(i)}
                showResults={hasVoted}
              />
            ))}
          </div>

          {!hasVoted ? (
            <Button
              variant="hero"
              size="lg"
              className="w-full"
              disabled={selectedIndex === null}
              onClick={handleVote}
            >
              Cast Vote
            </Button>
          ) : (
            <>
              <PollChart data={chartData} />
              <Button
                variant="outline"
                className="w-full mt-4"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Link copied!");
                }}
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share Poll
              </Button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default PollVoting;
