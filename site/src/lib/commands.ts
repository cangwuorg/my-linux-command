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

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  文件管理: "文件与目录操作、磁盘分区、挂载与文件系统维护。",
  文本处理: "文本查看、检索、替换、格式化与编码转换。",
  网络: "网络配置、连通性测试、抓包、传输与无线连接。",
  系统管理: "进程、服务、内核、日志、启动引导与系统信息。",
  开发工具: "编译构建、调试、版本控制与编程语言运行时。",
  云原生: "容器、Kubernetes、镜像构建与基础设施工具。",
  压缩备份: "归档打包、压缩解压与备份传输。",
  用户权限: "账户与用户组管理、权限提升与访问控制。",
  软件包: "各发行版的包管理器、仓库与镜像源配置。",
  编辑器: "命令行文本编辑器的使用与配置。",
  Shell内建: "Shell 自身提供的命令与脚本编程能力。",
  其他: "不便归类的数值计算与杂项工具。",
};

export function categorySlug(category: Category): string {
  return CATEGORY_SLUGS[category];
}

export function categoryPath(category: Category): string {
  return `/${categorySlug(category)}/`;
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
