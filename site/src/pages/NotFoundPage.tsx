import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { StatePanel } from "../components/StatePanels";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <StatePanel
        icon={<span className="font-mono text-3xl">404</span>}
        title="页面不存在"
        description="这个地址没有对应的命令或页面。返回首页，搜索你需要的命令。"
        action={
          <Link
            to="/"
            className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            返回首页
          </Link>
        }
      />
    </div>
  );
}
