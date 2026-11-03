import { ArrowUpRight } from "lucide-react";
import { commands } from "../lib/commands";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <p className="font-mono text-sm font-semibold">the-linux-command</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {commands.length} 条命令的中文速查原型，支持模糊搜索、分类浏览与完整文档阅读。
            </p>
          </div>

          <div className="text-sm">
            <p className="font-medium">数据来源</p>
            <ul className="mt-2 space-y-1.5 text-muted-foreground">
              <li>
                <a
                  href="https://github.com/jaywcjlove/linux-command"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  jaywcjlove/linux-command
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>本仓库 commands/ 目录 · 240 条待补充</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 the-linux-command</p>
          <p>命令文档版权归原作者所有，仅供学习使用。</p>
        </div>
      </div>
    </footer>
  );
}
