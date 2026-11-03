import type { ReactNode } from "react";

interface HighlightProps {
  text: string;
  indices?: readonly (readonly [number, number])[];
}

export function Highlight({ text, indices }: HighlightProps) {
  if (!indices || indices.length === 0) return <>{text}</>;

  const ranges = [...indices]
    .sort((a, b) => a[0] - b[0])
    .reduce<Array<[number, number]>>((merged, [start, end]) => {
      const previous = merged[merged.length - 1];
      if (previous && start <= previous[1] + 1) {
        previous[1] = Math.max(previous[1], end);
      } else {
        merged.push([start, end]);
      }
      return merged;
    }, []);

  const parts: ReactNode[] = [];
  let cursor = 0;

  ranges.forEach(([start, end], index) => {
    const safeStart = Math.max(0, Math.min(start, text.length));
    const safeEnd = Math.max(safeStart, Math.min(end + 1, text.length));
    if (safeStart > cursor) parts.push(text.slice(cursor, safeStart));
    if (safeEnd > safeStart) {
      parts.push(
        <mark
          key={`${safeStart}-${index}`}
          className="rounded-[2px] bg-primary/20 font-medium text-inherit"
        >
          {text.slice(safeStart, safeEnd)}
        </mark>,
      );
    }
    cursor = Math.max(cursor, safeEnd);
  });

  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
}
