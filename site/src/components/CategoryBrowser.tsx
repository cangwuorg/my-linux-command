import { useEffect, useState } from "react";
import {
  CATEGORIES,
  CATEGORY_SLUGS,
  categoryCounts,
  commands,
} from "../lib/commands";
import { CommandCard } from "./CommandCard";
import { SectionHeading } from "./SectionHeading";

const PAGE_SIZE = 12;

export function CategoryBrowser() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visible = commands.slice(0, visibleCount);

  // 兼容旧链接 /?category=xxx，自动跳转到新的分类汇总页。
  useEffect(() => {
    try {
      const legacy = new URLSearchParams(window.location.search).get("category");
      if (!legacy) return;
      const matched = CATEGORIES.find((category) => category === legacy);
      if (matched) window.location.replace(`/${CATEGORY_SLUGS[matched]}/`);
    } catch {
      // 读取 URL 失败时忽略，不影响页面展示。
    }
  }, []);

  return (
    <section aria-labelledby="category-heading" className="scroll-mt-24">
      <SectionHeading
        eyebrow="分类浏览"
        title="按用途查找命令"
        headingId="category-heading"
        description="十二个分类各有汇总页，点击分类进入完整清单。"
      />

      <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {CATEGORIES.map((category) => {
          const count = categoryCounts.get(category) ?? 0;
          return (
            <a
              key={category}
              href={`/${CATEGORY_SLUGS[category]}/`}
              className="flex min-h-11 flex-none items-center gap-2 rounded-full border border-border bg-card px-4 text-sm text-muted-foreground transition-colors duration-150 hover:border-primary/40 hover:bg-accent/40 hover:text-foreground"
            >
              {category}
              <span className="font-mono text-[10px] text-muted-foreground">{count}</span>
            </a>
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
          显示 {visible.length} / {commands.length} 条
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
          {visibleCount < commands.length ? (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 24)}
              className="min-h-11 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 active:bg-primary/85"
            >
              加载更多（还剩 {commands.length - visibleCount} 条）
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
