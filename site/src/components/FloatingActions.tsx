import { ArrowUp, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SearchBox } from "./SearchBox";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        searchButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [searchOpen]);

  function closeSearch() {
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  }

  return (
    <>
      <div className="fixed bottom-5 right-4 z-30 flex flex-col items-center gap-2 sm:bottom-8 sm:right-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="返回顶部"
          title="返回顶部"
          className={`flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-all duration-200 hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            showTop
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          <ArrowUp size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button
          ref={searchButtonRef}
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="打开搜索"
          aria-haspopup="dialog"
          title="搜索（Ctrl K）"
          className="flex size-11 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground shadow-lg transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Search size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {searchOpen ? (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSearch();
          }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-background/70 px-4 pb-10 pt-[10vh] backdrop-blur-sm sm:pt-[14vh]"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="搜索命令"
            className="w-full max-w-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs text-muted-foreground">
                <kbd className="rounded-sm border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd>{" "}
                关闭
              </span>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="关闭搜索"
                className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <SearchBox onSelect={closeSearch} />
          </div>
        </div>
      ) : null}
    </>
  );
}
