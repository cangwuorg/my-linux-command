import Fuse, { type FuseResult } from "fuse.js";
import { commands, type CommandEntry } from "./commands";

export const SEARCH_RESULT_LIMIT = 8;

export const commandFuse = new Fuse<CommandEntry>(commands, {
  keys: [
    { name: "name", weight: 3 },
    { name: "description", weight: 1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  includeMatches: true,
  includeScore: true,
  minMatchCharLength: 1,
});

export type CommandSearchResult = FuseResult<CommandEntry>;

export function searchCommands(query: string): CommandSearchResult[] {
  const normalized = query.trim();
  if (!normalized) return [];
  return commandFuse.search(normalized, { limit: SEARCH_RESULT_LIMIT });
}

export function matchIndices(
  text: string,
  query: string,
  indices: readonly (readonly [number, number])[] | undefined,
) {
  if (indices && indices.length > 0) return indices;
  if (!query) return undefined;
  const start = text.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
  return start === -1 ? undefined : [[start, start + query.length - 1] as const];
}
