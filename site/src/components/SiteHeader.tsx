import { Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { commands } from "../lib/commands";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-14 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-md"
        >
          <span className="flex size-8 flex-none items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Terminal size={16} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">
              Linux 命令速查
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-wide text-muted-foreground sm:block">
              the-linux-command
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-muted-foreground sm:inline">
            {commands.length} 条命令
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
