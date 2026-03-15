import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface VoteOptionProps {
  label: string;
  votes: number;
  totalVotes: number;
  isSelected?: boolean;
  onVote?: () => void;
  showResults?: boolean;
  index: number;
}

const barColors = [
  "bg-primary",
  "bg-secondary",
  "bg-accent",
  "bg-chart-4",
  "bg-chart-5",
  "bg-destructive",
];

const VoteOption = ({ label, votes, totalVotes, isSelected, onVote, showResults, index }: VoteOptionProps) => {
  const percent = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
  const colorClass = barColors[index % barColors.length];

  return (
    <button
      onClick={onVote}
      disabled={showResults}
      className={cn(
        "relative w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 overflow-hidden",
        showResults
          ? "border-border cursor-default"
          : "border-border hover:border-primary hover:shadow-glow cursor-pointer",
        isSelected && "border-primary ring-2 ring-primary/20"
      )}
    >
      {showResults && (
        <motion.div
          className={cn("absolute inset-y-0 left-0 opacity-15 rounded-xl", colorClass)}
          initial={{ width: "0%" }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      )}

      <div className="relative flex items-center justify-between">
        <span className="font-medium text-sm text-foreground">{label}</span>
        {showResults && (
          <motion.span
            className="text-sm font-semibold text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {percent}%
          </motion.span>
        )}
      </div>
    </button>
  );
};

export default VoteOption;
