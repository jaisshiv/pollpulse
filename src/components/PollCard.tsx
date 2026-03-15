import { Link } from "react-router-dom";
import { BarChart3, Users, Vote } from "lucide-react";
import { cn } from "@/lib/utils";

interface PollCardProps {
  id: string;
  question: string;
  totalVotes: number;
  optionCount: number;
  isActive?: boolean;
  className?: string;
}

const PollCard = ({ id, question, totalVotes, optionCount, isActive = true, className }: PollCardProps) => {
  return (
    <Link
      to={`/poll/${id}`}
      className={cn(
        "block bg-card border border-border rounded-xl p-5 hover:shadow-glow transition-all duration-200 animate-fade-in group",
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className={cn(
            "w-2 h-2 rounded-full mt-2",
            isActive ? "bg-accent" : "bg-muted-foreground"
          )}
        />
        <BarChart3 className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>

      <h3 className="font-display font-semibold text-foreground text-sm leading-snug mb-4 line-clamp-2">
        {question}
      </h3>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Vote className="w-3.5 h-3.5" />
          <span>{optionCount} options</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-3.5 h-3.5" />
          <span>{totalVotes.toLocaleString()} votes</span>
        </div>
      </div>
    </Link>
  );
};

export default PollCard;
