export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
          <p>© 2026 the-linux-command</p>
          <p>
            Linux命令的中文速查手册，基于{" "}
            <a
              href="https://github.com/jaywcjlove/linux-command"
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              jaywcjlove项目
            </a>
            构建，并增加超200条命令。
          </p>
        </div>
      </div>
    </footer>
  );
}
