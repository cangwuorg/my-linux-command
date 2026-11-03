import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { CommandEntry } from "../lib/commands";

interface CommandCardProps {
  command: CommandEntry;
  showCategory?: boolean;
  to?: string;
}

export function CommandCard({ command, showCategory = false, to }: CommandCardProps) {
  return (
    <Link
      to={to ?? `/c/${encodeURIComponent(command.name)}`}
      className="group flex min-h-24 flex-col justify-between gap-3 rounded-lg border border-border bg-card p-4 transition-colors duration-150 hover:border-primary/40 hover:bg-accent/40"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="break-all font-mono text-[15px] font-semibold leading-5">
          {command.name}
        </span>
        <ArrowUpRight
          size={15}
          strokeWidth={1.75}
          className="mt-0.5 flex-none text-muted-foreground/50 transition-colors duration-150 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>

      <div className="flex items-end justify-between gap-3">
        <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
          {command.description}
        </p>
        {showCategory ? (
          <span className="flex-none rounded-sm border border-border bg-background px-1.5 py-0.5 text-[10px] leading-4 text-muted-foreground">
            {command.category}
          </span>
        ) : null}
      </div>
    </Link>
  );
}
