export type CommandContentMap = Record<string, string>;

let contentPromise: Promise<CommandContentMap> | null = null;

/**
 * All command documents are emitted as one static JSON asset. It is fetched
 * only when a detail page opens and then cached for the rest of the session.
 */
export function loadCommandContents() {
  if (!contentPromise) {
    contentPromise = fetch("/command-content.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}，文档可能尚未生成`);
        }
        return response.json() as Promise<CommandContentMap>;
      })
      .catch((error: unknown) => {
        contentPromise = null;
        throw error;
      });
  }
  return contentPromise;
}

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
