import rawCommands from "../data/commands.json";
import categoryData from "../data/categories.json";

export type Category =
  | "文件管理"
  | "文本处理"
  | "网络"
  | "系统管理"
  | "开发工具"
  | "云原生"
  | "压缩备份"
  | "用户权限"
  | "软件包"
  | "编辑器"
  | "Shell内建"
  | "其他";

export const CATEGORY_SLUGS: Record<Category, string> = {
  文件管理: "file-management",
  文本处理: "text-processing",
  网络: "network",
  系统管理: "system-admin",
  开发工具: "dev-tools",
  云原生: "cloud-native",
  压缩备份: "archive",
  用户权限: "user-perms",
  软件包: "packages",
  编辑器: "editors",
  Shell内建: "shell-builtins",
  其他: "misc",
};

export function categorySlug(category: Category): string {
  return CATEGORY_SLUGS[category];
}

export function commandPath(command: Pick<CommandEntry, "name" | "category">): string {
  return `/${categorySlug(command.category)}/${encodeURIComponent(command.name)}`;
}

export interface CommandEntry {
  name: string;
  description: string;
  category: Category;
}

export const CATEGORIES = categoryData as Category[];

export const commands = rawCommands as CommandEntry[];

export const commandByName = new Map(
  commands.map((command) => [command.name, command]),
);

export const categoryCounts = commands.reduce((counts, command) => {
  counts.set(command.category, (counts.get(command.category) ?? 0) + 1);
  return counts;
}, new Map<Category, number>());

export const HOT_COMMANDS = [
  "ls",
  "cd",
  "cp",
  "mv",
  "rm",
  "grep",
  "cat",
  "ssh",
  "chmod",
  "chown",
  "tar",
  "vim",
  "find",
  "ps",
  "top",
  "systemctl",
  "journalctl",
] as const;

// vim 当前未收录独立文档；仍保留在热门名单中，并明确指向 vi 的文档。
export const hotCommands: CommandEntry[] = HOT_COMMANDS.flatMap((name) => {
  const command = commandByName.get(name);
  if (command) return [command];
  if (name === "vim") {
    return [
      {
        name: "vim",
        description: "Vim 编辑器；仓库暂无独立文档，可先查看 vi 的用法。",
        category: "编辑器",
      },
    ];
  }
  return [];
});

const HOT_COMMAND_ALIASES = new Map<string, string>([["vim", "/editors/vi"]]);

export function hotCommandPath(command: CommandEntry) {
  return HOT_COMMAND_ALIASES.get(command.name) ?? commandPath(command);
}

export function relatedCommands(command: CommandEntry, limit = 6) {
  return commands
    .filter(
      (candidate) =>
        candidate.category === command.category && candidate.name !== command.name,
    )
    .slice(0, limit);
}
