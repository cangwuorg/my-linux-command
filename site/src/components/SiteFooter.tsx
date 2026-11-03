import { commands } from "../lib/commands";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm font-semibold">the-linux-command</p>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            {commands.length} 条命令的中文速查手册，支持模糊搜索、分类浏览与完整文档阅读。本站基于{" "}
            <a
              href="https://github.com/jaywcjlove/linux-command"
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              jaywcjlove/linux-command
            </a>{" "}
            构建，并参考了 RockyLinux、freeCodeCamp、SS64 等公开资料。
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 the-linux-command</p>
          <p>命令文档版权归原作者所有，仅供学习使用。</p>
        </div>
      </div>
    </footer>
  );
}
