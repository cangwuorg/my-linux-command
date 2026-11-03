import { Search, SearchX, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import {
  searchCommands,
  type CommandSearchResult,
  type MatchRange,
} from "../lib/search";
import { commandPath } from "../lib/commands";
import { Highlight } from "./Highlight";

function matchFor(
  matches: MatchRange[] | undefined,
  key: "name" | "description",
) {
  return matches?.find((match) => match.key === key)?.indices;
}

export function SearchBox({ onSelect }: { onSelect?: () => void }) {
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const debouncedQuery = useDebouncedValue(query, 200);
  const trimmedQuery = debouncedQuery.trim();
  const [results, setResults] = useState<CommandSearchResult[]>([]);
  const [pending, setPending] = useState(false);
  const searching = query !== debouncedQuery || pending;

  useEffect(() => {
    const normalized = debouncedQuery.trim();
    if (!normalized) {
      setResults([]);
      setPending(false);
      return;
    }

    let cancelled = false;
    setPending(true);
    searchCommands(normalized)
      .then((next) => {
        if (cancelled) return;
        setResults(next);
        setPending(false);
      })
      .catch(() => {
        if (cancelled) return;
        setResults([]);
        setPending(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [debouncedQuery]);

  useEffect(() => {
    if (activeIndex < 0) return;
    const option = document.getElementById(`${listboxId}-option-${activeIndex}`);
    option?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, listboxId]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const showPanel = open && (trimmedQuery.length > 0 || searching);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length === 0) return;
      setOpen(true);
      setActiveIndex((current) => (current + 1) % results.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length === 0) return;
      setOpen(true);
      setActiveIndex((current) => (current - 1 + results.length) % results.length);
      return;
    }

    if (event.key === "Enter") {
      const result = results[activeIndex];
      if (!result) return;
      event.preventDefault();
      setOpen(false);
      onSelect?.();
      window.location.assign(commandPath(result.item));
      return;
    }

    if (event.key === "Escape") {
      if (!query) return;
      event.preventDefault();
      setQuery("");
      setActiveIndex(0);
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search
          size={20}
          strokeWidth={1.75}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          aria-keyshortcuts="/"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-label="搜索 Linux 命令"
          aria-expanded={showPanel}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showPanel && results[activeIndex]
              ? `${listboxId}-option-${activeIndex}`
              : undefined
          }
          placeholder="搜索命令，如 grep、tar、systemctl…"
          autoComplete="off"
          spellCheck={false}
          className="h-14 w-full rounded-lg border border-border bg-card pl-12 pr-12 text-base text-foreground shadow-sm outline-none transition-colors duration-150 placeholder:text-muted-foreground/80 hover:border-border focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/25 sm:h-16 sm:pl-14 sm:text-lg [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            aria-label="清空搜索"
            className="absolute right-1.5 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
          >
            <X size={17} aria-hidden="true" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-sm border border-border bg-muted px-2 py-1 font-mono text-[10px] text-muted-foreground sm:block">
            /
          </kbd>
        )}
      </div>

      {showPanel ? (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-lg border border-border bg-popover shadow-lg">
          {searching ? (
            <div className="flex items-center gap-2 px-4 py-4 text-sm text-muted-foreground">
              <span className="size-2 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
              正在搜索…
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
              <SearchX size={22} strokeWidth={1.5} className="text-muted-foreground" aria-hidden="true" />
              <p className="text-sm font-medium">没有找到，试试更短的关键词</p>
              <p className="text-xs text-muted-foreground">
                也可以按 Esc 清空后，从分类中浏览。
              </p>
            </div>
          ) : (
            <>
              <p className="border-b border-border px-4 py-2 text-[11px] text-muted-foreground">
                找到 {results.length} 个相关命令
              </p>
              <ul
                id={listboxId}
                role="listbox"
                aria-label="搜索结果"
                className="max-h-[min(60vh,26rem)] overflow-y-auto p-1.5"
              >
                {results.map((result, index) => {
                  const command = result.item;
                  return (
                    <li key={command.name} role="option" aria-selected={index === activeIndex} id={`${listboxId}-option-${index}`}>
                      <a
                        href={commandPath(command)}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => {
                          setOpen(false);
                          onSelect?.();
                        }}
                        className={`flex min-h-14 items-start gap-3 rounded-md px-3 py-2.5 transition-colors duration-150 ${
                          index === activeIndex ? "bg-accent" : "hover:bg-accent/60"
                        }`}
                      >
                        <span className="mt-0.5 flex size-7 flex-none items-center justify-center rounded-sm border border-border bg-background font-mono text-[11px] text-muted-foreground">
                          $
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="break-all font-mono text-sm font-semibold">
                              <Highlight
                                text={command.name}
                                indices={matchFor(result.matches, "name")}
                              />
                            </span>
                            <span className="rounded-sm bg-muted px-1.5 py-0.5 text-[10px] leading-4 text-muted-foreground">
                              {command.category}
                            </span>
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-xs leading-5 text-muted-foreground">
                            <Highlight
                              text={command.description}
                              indices={matchFor(result.matches, "description")}
                            />
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="hidden items-center gap-4 border-t border-border px-4 py-2 text-[11px] text-muted-foreground sm:flex">
                <span><kbd className="font-mono">↑↓</kbd> 选择</span>
                <span><kbd className="font-mono">Enter</kbd> 打开</span>
                <span><kbd className="font-mono">Esc</kbd> 清空</span>
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
