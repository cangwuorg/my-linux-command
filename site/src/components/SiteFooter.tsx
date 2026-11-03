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
              {commands.length} 条命令的中文速查手册，支持模糊搜索、分类浏览与完整文档阅读。
              文档以 jaywcjlove/linux-command 为基础，融合多个权威来源扩展而成。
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
                  jaywcjlove/linux-command（基础文档库）
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://docs.rockylinux.org/10/books/admin_guide/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  RockyLinux Admin Guide
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bobbyiliev/101-linux-commands"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  101 Linux Commands
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.freecodecamp.org/news/the-linux-commands-handbook/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  freeCodeCamp Linux Commands Handbook
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://ss64.com/bash/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  SS64 Bash Reference
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.geeksforgeeks.org/linux-unix/linux-commands-cheat-sheet/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  GeeksforGeeks Linux Commands Cheat Sheet
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://linux-commands.labex.io/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  LabEx Linux Commands
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Nikoo-Asadnejad/Linux-Commands-Cheat-Sheet"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  Nikoo Linux Commands Cheat Sheet
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://research.it.iastate.edu/guides-linux-basic-commands-and-concepts"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  Iowa State University Linux Guide
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 the-linux-command</p>
          <p>命令文档版权归原作者所有，仅供学习使用。</p>
        </div>      </div>
    </footer>
  );
}
