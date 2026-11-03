import Fuse from "fuse.js";
import { commands, type CommandEntry } from "./commands";
import {
  rankCommands,
  type MatchRange,
  type RankedResult,
} from "./search-rank";

export type { MatchRange };

export const SEARCH_RESULT_LIMIT = 8;

export type CommandSearchResult = {
  item: CommandEntry;
  score: number;
  matches: MatchRange[];
};

type SearchIndex = Record<string, string>;

let indexPromise: Promise<SearchIndex> | null = null;

/** 正文索引按需加载，首屏只加载命令列表。 */
export function loadSearchIndex(): Promise<SearchIndex> {
  if (!indexPromise) {
    indexPromise = fetch("/search-index.json")
      .then((response) => (response.ok ? (response.json() as Promise<SearchIndex>) : {}))
      .catch(() => ({}));
  }
  return indexPromise;
}

const englishFuse = new Fuse<CommandEntry>(commands, {
  keys: [
    { name: "name", weight: 3 },
    { name: "description", weight: 1 },
  ],
  threshold: 0.4,
  ignoreLocation: true,
  includeMatches: true,
  includeScore: true,
  minMatchCharLength: 1,
});

const ASCII_ONLY = /^[\x20-\x7e]+$/;

function fuseMatches(
  matches:
    | ReadonlyArray<{ key?: string; indices: ReadonlyArray<readonly [number, number]> }>
    | undefined,
): MatchRange[] {
  if (!matches) return [];
  const result: MatchRange[] = [];
  for (const match of matches) {
    if (match.key !== "name" && match.key !== "description") continue;
    result.push({
      key: match.key,
      indices: match.indices.map(([start, end]) => [start, end] as [number, number]),
    });
  }
  return result;
}

export async function searchCommands(query: string): Promise<CommandSearchResult[]> {
  const normalized = query.trim();
  if (!normalized) return [];

  const index = await loadSearchIndex();
  const ranked: RankedResult<CommandEntry>[] = rankCommands(
    commands,
    index,
    normalized,
    SEARCH_RESULT_LIMIT,
  );

  const results: CommandSearchResult[] = ranked.map((result) => ({
    item: result.item,
    score: result.score,
    matches: result.matches,
  }));

  // 英文命令名仍用 Fuse 做拼写容错（sshh → ssh）；中文查询不走 Fuse。
  if (ASCII_ONLY.test(normalized) && results.length < SEARCH_RESULT_LIMIT) {
    const seen = new Set(results.map((result) => result.item.name));
    for (const fuseResult of englishFuse.search(normalized, {
      limit: SEARCH_RESULT_LIMIT,
    })) {
      if (results.length >= SEARCH_RESULT_LIMIT) break;
      if (seen.has(fuseResult.item.name)) continue;
      seen.add(fuseResult.item.name);
      results.push({
        item: fuseResult.item,
        score: 0,
        matches: fuseMatches(fuseResult.matches),
      });
    }
  }

  return results;
}
