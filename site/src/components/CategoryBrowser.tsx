import { useEffect, useState } from "react";
import { CATEGORIES, categoryCounts, commands, type Category } from "../lib/commands";
import { CommandCard } from "./CommandCard";
import { SectionHeading } from "./SectionHeading";

export type CategorySelection = Category | "全部";

interface CategoryBrowserProps {
  initialCategory?: CategorySelection;
}

const PAGE_SIZE = 12;

export function CategoryBrowser({ initialCategory = "全部" }: CategoryBrowserProps) {
  const [selected, setSelected] = useState<CategorySelection>(initialCategory);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const filtered =
    selected === "全部"
      ? commands
      : commands.filter((command) => command.category === selected);
  const visible = filtered.slice(0, visibleCount);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selected]);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (selected === "全部") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", selected);
      }
      window.history.replaceState(null, "", url);
    } catch {
      // URL 读取失败时忽略，不影响分类切换。
    }
  }, [selected]);

  function handleSelect(category: CategorySelection) {
    setVisibleCount(PAGE_SIZE);
    setSelected(category);
  }

  return (
    <section aria-labelledby="category-heading" className="scroll-mt-24">
      <SectionHeading
        eyebrow="分类浏览"
        title="按用途查找命令"
        headingId="category-heading"
        description="十二个常见分类覆盖日常运维与开发场景，切换分类查看完整清单。"
      />

      <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {(["全部", ...CATEGORIES] as CategorySelection[]).map((category) => {
          const count = category === "全部" ? commands.length : (categoryCounts.get(category) ?? 0);
          const active = category === selected;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleSelect(category)}
              aria-pressed={active}
              className={`flex min-h-11 flex-none items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-150 ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {category}
              <span
                className={`font-mono text-[10px] ${
                  active ? "text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((command) => (
          <CommandCard key={command.name} command={command} />
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          显示 {visible.length} / {filtered.length} 条
          {selected !== "全部" ? ` · ${selected}` : ""}
        </p>
        <div className="flex gap-2">
          {visibleCount > PAGE_SIZE ? (
            <button
              type="button"
              onClick={() => setVisibleCount(PAGE_SIZE)}
              className="min-h-11 rounded-md border border-border bg-card px-4 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            >
              收起
            </button>
          ) : null}
          {visibleCount < filtered.length ? (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 24)}
              className="min-h-11 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 active:bg-primary/85"
            >
              加载更多（还剩 {filtered.length - visibleCount} 条）
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
