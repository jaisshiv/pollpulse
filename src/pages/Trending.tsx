import Sidebar from "@/components/Sidebar";
import PollCard from "@/components/PollCard";
import { motion } from "framer-motion";

const trendingPolls = [
  { id: "t1", question: "Will AI replace most jobs within the next decade?", totalVotes: 8421, optionCount: 3 },
  { id: "t2", question: "What's the most important skill to learn in 2026?", totalVotes: 5672, optionCount: 5 },
  { id: "t3", question: "Should social media have age verification?", totalVotes: 4219, optionCount: 2 },
  { id: "t4", question: "Which renewable energy source has the most potential?", totalVotes: 3104, optionCount: 4 },
  { id: "t5", question: "Is a 4-day work week more productive?",totalVotes: 6890, optionCount: 3 },
  { id: "t6", question: "Should coding be mandatory in all schools?", totalVotes: 2890, optionCount: 2 },
];

const Trending = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-60 p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">Trending Polls</h1>
          <p className="text-sm text-muted-foreground mb-8">See what everyone is voting on right now</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingPolls.map((poll) => (
              <PollCard key={poll.id} {...poll} />
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Trending;
