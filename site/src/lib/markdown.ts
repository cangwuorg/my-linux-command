export type CommandContentMap = Record<string, string>;

/**
 * The page header already renders the command name and one-line description,
 * so drop the document preamble (`name`, `===`, description) before rendering.
 */
export function stripCommandPreamble(markdown: string) {
  const normalized = markdown.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const separatorIndex = lines.findIndex((line) => /^=+$/.test(line.trim()));
  if (separatorIndex === -1) return normalized.trim();

  let start = separatorIndex + 1;
  while (start < lines.length && !lines[start].trim()) start += 1;
  if (start < lines.length) start += 1;
  while (start < lines.length && !lines[start].trim()) start += 1;

  return lines.slice(start).join("\n").trim();
}
