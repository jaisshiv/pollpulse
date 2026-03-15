import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PlusCircle, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Sidebar from "@/components/Sidebar";
import PollCard from "@/components/PollCard";

const mockPolls = [
  { id: "1", question: "What's the best programming language for beginners in 2026?", totalVotes: 1284, optionCount: 4 },
  { id: "2", question: "Should AI-generated art be allowed in design competitions?", totalVotes: 892, optionCount: 3 },
  { id: "3", question: "Which framework do you prefer for building web apps?", totalVotes: 2341, optionCount: 5 },
  { id: "4", question: "Remote work vs hybrid vs office — what's your ideal setup?", totalVotes: 567, optionCount: 3 },
  { id: "5", question: "What feature matters most in a smartphone?", totalVotes: 1023, optionCount: 6 },
  { id: "6", question: "How many hours of sleep do you get on average?", totalVotes: 445, optionCount: 4 },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-60 p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">Manage your polls and track engagement</p>
            </div>
            <div className="flex gap-3">
              <Button variant="ai" asChild>
                <Link to="/ai-generate">
                  <Sparkles className="w-4 h-4 mr-1" />
                  AI Generate
                </Link>
              </Button>
              <Button variant="hero" asChild>
                <Link to="/create">
                  <PlusCircle className="w-4 h-4 mr-1" />
                  Create Poll
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "Total Polls", value: "12", icon: TrendingUp },
              { label: "Total Votes", value: "6,552", icon: TrendingUp },
              { label: "Active Polls", value: "8", icon: TrendingUp },
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-5">
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Polls Grid */}
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Your Polls</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPolls.map((poll) => (
              <PollCard key={poll.id} {...poll} />
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
