import { RotateCcw, SearchX, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

interface StatePanelProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function StatePanel({ icon, title, description, action }: StatePanelProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-card px-6 py-14 text-center"
    >
      <span className="text-muted-foreground">{icon}</span>
      <h2 className="text-base font-semibold">{title}</h2>
      {description ? (
        <p className="max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      ) : null}
      {action}
    </div>
  );
}

export function NotFoundPanel({ name }: { name: string }) {
  return (
    <StatePanel
      icon={<SearchX size={28} strokeWidth={1.5} aria-hidden="true" />}
      title="命令未收录"
      description={`没有找到「${name}」对应的命令文档。可以返回首页搜索，或从分类中浏览。`}
    />
  );
}

export function ErrorPanel({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <StatePanel
      icon={<TriangleAlert size={28} strokeWidth={1.5} aria-hidden="true" />}
      title="加载失败"
      description={message}
      action={
        onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm transition-colors duration-150 hover:bg-muted"
          >
            <RotateCcw size={15} aria-hidden="true" />
            重试
          </button>
        ) : undefined
      }
    />
  );
}

const SKELETON_WIDTHS = ["w-[92%]", "w-[84%]", "w-[68%]"];

export function LoadingPanel() {
  return (
    <div role="status" aria-live="polite" className="space-y-4">
      <span className="sr-only">正在加载命令文档…</span>
      <div className="h-8 w-40 animate-pulse rounded-md bg-muted motion-reduce:animate-none" />
      <div className="h-4 w-2/3 animate-pulse rounded-sm bg-muted motion-reduce:animate-none" />
      <div className="mt-8 space-y-3">
        {Array.from({ length: 7 }, (_, index) => (
          <div
            key={index}
            className={`h-4 animate-pulse rounded-sm bg-muted motion-reduce:animate-none ${SKELETON_WIDTHS[index % SKELETON_WIDTHS.length]}`}
          />
        ))}
      </div>
    </div>
  );
}
