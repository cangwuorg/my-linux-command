import { ArrowRight, Terminal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { CategoryBrowser, type CategorySelection } from "../components/CategoryBrowser";
import { CommandCard } from "../components/CommandCard";
import { SearchBox } from "../components/SearchBox";
import { SectionHeading } from "../components/SectionHeading";
import {
  CATEGORIES,
  commands,
  hotCommandPath,
  hotCommands,
  type Category,
} from "../lib/commands";

function parseCategory(value: string | null): CategorySelection {
  return value && (CATEGORIES as string[]).includes(value)
    ? (value as Category)
    : "全部";
}

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = parseCategory(searchParams.get("category"));

  function selectCategory(category: CategorySelection) {
    setSearchParams(category === "全部" ? {} : { category }, { replace: true });
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70">
        <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground shadow-sm">
              <Terminal size={13} className="text-primary" aria-hidden="true" />
              {commands.length} 条命令 · 中文速查 · 离线可用
            </div>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Linux 命令，
              <span className="text-primary">一搜即达</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              输入命令名或用途描述，立即定位用法、参数与示例。
              <br className="hidden sm:block" />
              覆盖文件、网络、系统管理等 10 个分类。
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-2xl sm:mt-10">
            <SearchBox />
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span><kbd className="font-mono">↑↓</kbd> 选择</span>
              <span><kbd className="font-mono">Enter</kbd> 打开</span>
              <span><kbd className="font-mono">Esc</kbd> 清空</span>
              <span className="hidden sm:inline">不区分大小写</span>
            </div>
          </div>

          <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-border rounded-lg border border-border bg-card/70 backdrop-blur-sm">
            {[
              { label: "已收录命令", value: commands.length, target: "category-heading" },
              { label: "命令分类", value: CATEGORIES.length, target: "category-heading" },
              { label: "热门推荐", value: hotCommands.length, target: "hot-heading" },
            ].map((item) => (
              <a
                key={item.label}
                href={`#${item.target}`}
                onClick={(event) => {
                  event.preventDefault();
                  document
                    .getElementById(item.target)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="group block px-3 py-3 text-center transition-colors duration-150 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:py-4"
              >
                <dt className="text-[11px] text-muted-foreground group-hover:text-foreground">
                  {item.label}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold sm:text-xl">
                  {item.value}
                </dd>
              </a>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="pt-14 sm:pt-16" aria-labelledby="hot-heading">
          <SectionHeading
            eyebrow="热门命令"
            title="高频命令，随手可查"
            headingId="hot-heading"
            description="从日常最常用的命令开始，快速进入完整文档。"
            action={
              <button
                type="button"
                onClick={() => {
                  selectCategory("全部");
                  document
                    .getElementById("category-heading")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-md px-1 text-sm font-medium text-primary transition-colors duration-150 hover:text-primary/80 sm:self-auto"
              >
                浏览全部命令
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            }
          />
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hotCommands.map((command) => (
              <CommandCard
                key={command.name}
                command={command}
                to={hotCommandPath(command)}
                showCategory
              />
            ))}
          </div>
        </section>

        <div className="mt-16 sm:mt-20">
          <CategoryBrowser selected={selected} onSelect={selectCategory} />
        </div>
      </div>
    </>
  );
}
