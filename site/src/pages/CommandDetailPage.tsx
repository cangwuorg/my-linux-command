import { ArrowLeft, Check, ChevronRight, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import remarkGfm from "remark-gfm";
import { ErrorPanel, LoadingPanel, NotFoundPanel } from "../components/StatePanels";
import { commandByName, relatedCommands } from "../lib/commands";
import { copyText } from "../lib/clipboard";
import { loadCommandContents, stripCommandPreamble } from "../lib/markdown";

type LoadState =
  | { status: "loading" }
  | { status: "ready"; name: string; content: string }
  | { status: "error"; name: string; message: string };

export function CommandDetailPage() {
  const { name = "" } = useParams();
  const command = commandByName.get(name);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!command) return;
    let cancelled = false;
    setState({ status: "loading" });

    loadCommandContents()
      .then((contents) => {
        if (cancelled) return;
        const markdown = contents[command.name];
        if (!markdown) throw new Error("未找到该命令的文档内容");
        const content = stripCommandPreamble(markdown);
        if (!content) throw new Error("文档内容为空");
        setState({ status: "ready", name: command.name, content });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error ? error.message : "无法读取命令文档，请稍后重试。";
        setState({ status: "error", name: command.name, message });
      });

    return () => {
      cancelled = true;
    };
  }, [command, attempt]);

  useEffect(() => {
    if (!command) return;
    const previousTitle = document.title;
    document.title = `${command.name} · Linux 命令速查`;
    return () => {
      document.title = previousTitle;
    };
  }, [command]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  useEffect(() => {
    setCopyState("idle");
    window.clearTimeout(copyTimer.current);
  }, [name]);

  if (!command) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <NotFoundPanel name={name} />
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-primary hover:text-primary/80"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            返回首页搜索
          </Link>
        </div>
      </div>
    );
  }

  const commandName = command.name;
  const visibleState: LoadState =
    state.status !== "loading" && state.name !== commandName
      ? { status: "loading" }
      : state;

  async function handleCopy() {
    try {
      await copyText(commandName);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2000);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label="面包屑" className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="rounded-sm transition-colors duration-150 hover:text-foreground">
          首页
        </Link>
        <ChevronRight size={13} aria-hidden="true" className="flex-none" />
        <Link
          to={`/?category=${encodeURIComponent(command.category)}`}
          className="rounded-sm transition-colors duration-150 hover:text-foreground"
        >
          {command.category}
        </Link>
        <ChevronRight size={13} aria-hidden="true" className="flex-none" />
        <span aria-current="page" className="break-all font-mono text-foreground">
          {command.name}
        </span>
      </nav>

      <header className="mt-6 border-b border-border pb-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-sm border border-border bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                {command.category}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                man {command.name}
              </span>
            </div>
            <h1 className="mt-3 break-all font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
              {command.name}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
              {command.description}
            </p>
          </div>

          <div className="flex flex-none flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 active:bg-primary/85"
            >
              {copyState === "copied" ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              {copyState === "copied" ? "已复制" : "复制命令名"}
            </button>
            <Link
              to="/"
              aria-label="返回首页"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              返回
            </Link>
          </div>
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-xs text-muted-foreground">
          {copyState === "copied"
            ? `已复制「${command.name}」到剪贴板`
            : copyState === "error"
              ? "复制失败，请手动选择命令名。"
              : ""}
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          {visibleState.status === "loading" ? <LoadingPanel /> : null}
          {visibleState.status === "error" ? (
            <ErrorPanel
              message={visibleState.message}
              onRetry={() => setAttempt((value) => value + 1)}
            />
          ) : null}
          {visibleState.status === "ready" ? (
            <article className="markdown-body" aria-label={`${command.name} 命令文档`}>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      target={href?.startsWith("http") ? "_blank" : undefined}
                      rel={href?.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {children}
                    </a>
                  ),
                  table: ({ children }) => (
                    <div className="markdown-table-wrap">
                      <table>{children}</table>
                    </div>
                  ),
                  pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
                  img: ({ src, alt }) => (
                    <img src={src} alt={alt ?? ""} loading="lazy" />
                  ),
                }}
              >
                {visibleState.content}
              </ReactMarkdown>
            </article>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-sm font-semibold">
            相关命令
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            同属「{command.category}」
          </p>
          <div className="mt-4 space-y-2">
            {relatedCommands(command).map((related) => (
              <Link
                key={related.name}
                to={`/c/${encodeURIComponent(related.name)}`}
                className="group flex min-h-11 flex-col justify-center rounded-md border border-border bg-card px-3 py-2.5 transition-colors duration-150 hover:border-primary/40 hover:bg-accent/40"
              >
                <span className="font-mono text-sm font-medium">{related.name}</span>
                <span className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                  {related.description}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-card p-4">
            <h2 className="text-sm font-semibold">继续搜索</h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              想查其他命令？回到首页输入关键词，支持按用途模糊匹配。
            </p>
            <Link
              to="/"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary transition-colors duration-150 hover:text-primary/80"
            >
              返回搜索
              <ChevronRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
