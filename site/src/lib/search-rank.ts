export interface RankableCommand {
  name: string;
  description: string;
  category: string;
}

export interface MatchRange {
  key: "name" | "description";
  indices: Array<[number, number]>;
}

export interface RankedResult<T extends RankableCommand> {
  item: T;
  score: number;
  matches: MatchRange[];
}

// 轻量意图词表：新手常说的口语，与手册里的术语并不一致（“结束进程” vs “发送信号”）。
// 命中后直接给对应命令加权，不改变正文检索本身。
const INTENT_HINTS: Array<[RegExp, string[], number?]> = [
  [/前几行|前\s*\d+\s*行|开头几行/, ["head"]],
  [/最后几行|末尾几行|尾部|最后\s*\d+\s*行/, ["tail"]],
  [/实时.{0,4}日志|跟踪日志|边跑边看日志/, ["tail", "journalctl"]],
  [/文件里.{0,4}(?:文字|内容)|搜索.{0,4}文字|查找.{0,4}文字/, ["grep", "ag", "ack"]],
  [/大文件/, ["find", "du", "ncdu"]],
  [/格式化.{0,4}(?:分区|磁盘|硬盘)/, ["mkfs", "mke2fs", "cfdisk", "fdisk", "parted"]],
  [/结束进程|杀死进程|杀掉进程|终止进程/, ["kill", "killall", "pkill", "skill"]],
  [/开机多久|运行了多久|开机时间|运行时间/, ["uptime", "w", "who"]],
  [/系统版本|发行版/, ["uname", "lsb_release", "hostnamectl"]],
  [/内核版本/, ["uname"]],
  [/显卡/, ["lspci", "lshw"]],
  [/添加用户|新建用户|创建用户/, ["useradd", "adduser"]],
  [/删除用户/, ["userdel", "deluser"]],
  [/可执行/, ["chmod"]],
  [/只读/, ["chmod", "chattr"]],
  [/更新系统|升级系统|更新软件/, ["apt", "dnf", "yum", "pacman", "zypper", "apt-get"]],
  [/已装软件|安装的软件|装了哪些/, ["dpkg", "rpm", "pacman", "apt"]],
  [/端口占用|占用端口|哪个进程.{0,6}端口/, ["ss", "netstat", "lsof", "fuser"]],
  [/从服务器.{0,6}文件|拉取文件|下载到本地/, ["scp", "rsync", "sftp"]],
  [/系统日志/, ["journalctl", "dmesg", "syslog"]],
  [/立即生效|重新加载配置|重载配置/, ["source", "systemctl"]],
  [/镜像/, ["docker", "skopeo", "buildah", "nerdctl", "crane"]],
  [/容器/, ["docker", "nerdctl", "distrobox"]],
  [/数据卷|端口映射/, ["docker"]],
  [/克隆|提交代码|切换分支|撤销修改|回滚/, ["git"]],
  [/nginx/i, ["nginx", "apachectl"]],
  [/反向代理|负载均衡/, ["nginx", "httpd"]],
  [/压缩/, ["tar", "zip", "7z"]],
  [/解压|解压缩/, ["tar", "unzip", "gunzip", "unrar", "7z"]],
  [/防火墙/, ["ufw", "iptables", "nft", "firewall-cmd"]],
  [/开放端口|放行端口/, ["ufw", "firewall-cmd", "iptables", "nft"]],
  [/定时/, ["crontab", "at"]],
  [/开机自启|开机启动/, ["systemctl", "chkconfig"]],
  [/挂载/, ["mount", "umount"]],
  [/端口/, ["ss", "netstat", "lsof", "nmap", "nc"]],
  [/测试网络|网络连通|通不通/, ["ping", "fping", "tracepath"]],
  [/下载文件|断点续传/, ["wget", "curl", "axel"]],
  [/流量/, ["iftop", "nethogs", "vnstat", "nload", "iptraf-ng"]],
  [/内存占用|内存使用|内存多大/, ["free", "top", "vmstat"]],
  [/cpu占用|cpu使用/i, ["top", "htop", "ps", "mpstat", "pidstat"]],
  [/磁盘空间|磁盘还剩/, ["df", "du"]],
  [/目录.{0,4}大小/, ["du", "ncdu"]],
  [/修改权限|改权限|权限设置/, ["chmod"]],
  [/修改.{0,4}所有者|改.{0,4}所有者/, ["chown"]],
  [/修改密码|设置密码|改密码/, ["passwd", "chpasswd"]],
  [/连接\s*wifi|连\s*wifi/i, ["wifi", "nmcli", "nmtui", "iwctl"]],
  [/wifi密码|无线密码/i, ["wifi", "nmcli"]],
  [/新建文件夹|创建文件夹|新建目录|建个文件夹/, ["mkdir"]],
  [/传文件到服务器|上传文件|上传到服务器/, ["scp", "rsync", "sftp"]],
  [/加密文件|文件加密|解密文件/, ["gpg", "openssl"]],
  [/查看差异|对比文件|文件差异/, ["diff", "git"]],
  [/抓包/, ["tcpdump", "ngrep"]],
  // 泛化名词用低权重兜底，避免盖过上面的具体意图。
  [/进程/, ["ps", "top", "htop", "pgrep", "pkill", "kill"], 45],
  [/用户/, ["useradd", "usermod", "userdel", "passwd", "id", "whoami"], 45],
  [/服务/, ["systemctl", "service", "chkconfig"], 45],
  [/日志/, ["journalctl", "dmesg", "tail", "logrotate"], 45],
  [/磁盘/, ["df", "du", "lsblk", "fdisk", "parted"], 45],
  [/权限/, ["chmod", "chown", "setfacl", "getfacl", "umask"], 45],
  [/文件/, ["ls", "cp", "mv", "rm", "find", "cat"], 45],
  [/网络/, ["ip", "ifconfig", "ping", "ss", "netstat"], 45],
];

const CJK = /[\u3400-\u9fff]/;
const ASCII_TOKEN = /[a-z0-9][a-z0-9_.+-]*/g;
const CJK_RUN = /[\u3400-\u9fff]+/g;
// 虚词不参与匹配，避免“怎么”“帮我”之类把结果带偏。
const STOP_CHARS = new Set(
  "的了着过吗呢吧啊呀哦嘛么怎如何请帮我你您他她它们这那哪个是在有和与及或把被给让对从到为以于之也就都还又很更最".split(
    "",
  ),
);

/**
 * 查询与索引共用的分词规则：英文按词切，中文按二元组（bigram）切，
 * 三元以上的中文串额外保留整串，用来给完整短语加权。
 */
export function tokenizeQuery(query: string): string[] {
  const lower = query.toLowerCase();
  const tokens = new Set<string>();

  for (const match of lower.matchAll(ASCII_TOKEN)) tokens.add(match[0]);
  for (const match of lower.matchAll(CJK_RUN)) {
    const run = match[0];
    for (const character of run) {
      if (!STOP_CHARS.has(character)) tokens.add(character);
    }
    if (run.length === 1) continue;
    for (let index = 0; index + 1 < run.length; index += 1) {
      tokens.add(run.slice(index, index + 2));
    }
    if (run.length >= 3) tokens.add(run);
  }

  return [...tokens];
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function makeMatcher(token: string) {
  if (CJK.test(token)) {
    return (text: string): Array<[number, number]> => {
      const lower = text.toLowerCase();
      const ranges: Array<[number, number]> = [];
      let from = 0;
      while (ranges.length < 4) {
        const at = lower.indexOf(token, from);
        if (at === -1) break;
        ranges.push([at, at + token.length - 1]);
        from = at + token.length;
      }
      return ranges;
    };
  }

  // 英文按词边界匹配，避免 ls 命中 false 这类子串误报。
  const pattern = new RegExp(
    `(^|[^a-z0-9_])${escapeRegExp(token)}(?=[^a-z0-9_]|$)`,
    "g",
  );

  return (text: string): Array<[number, number]> => {
    const lower = text.toLowerCase();
    const ranges: Array<[number, number]> = [];
    pattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while (ranges.length < 4 && (match = pattern.exec(lower))) {
      const start = match.index + match[1].length;
      ranges.push([start, start + token.length - 1]);
    }
    return ranges;
  };
}

export function mergeRanges(
  ranges: Array<[number, number]>,
): Array<[number, number]> {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const [start, end] of sorted) {
    const previous = merged[merged.length - 1];
    if (previous && start <= previous[1] + 1) {
      previous[1] = Math.max(previous[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}

/**
 * 纯函数排名：名称 > 一句话描述 > 正文，用文档频率（IDF）压制“命令”“文件”
 * 这类高频词，并对查询词覆盖度做整体加权。
 */
export function rankCommands<T extends RankableCommand>(
  entries: readonly T[],
  index: Record<string, string>,
  query: string,
  limit = 8,
): RankedResult<T>[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const tokens = tokenizeQuery(normalized);
  if (tokens.length === 0) return [];

  const matchers = new Map(tokens.map((token) => [token, makeMatcher(token)]));
  const isUnitToken = (token: string) => CJK.test(token) && token.length === 1;
  const primaryTokens = tokens.some((token) => !isUnitToken(token))
    ? tokens.filter((token) => !isUnitToken(token))
    : tokens;

  const hinted = new Map<string, number>();
  for (const [pattern, names, base = 90] of INTENT_HINTS) {
    if (!pattern.test(normalized)) continue;
    names.forEach((name, index) => {
      const boost = Math.max(25, base - index * 10);
      hinted.set(name, Math.max(hinted.get(name) ?? 0, boost));
    });
  }
  const documents = entries.map((item) => ({
    item,
    body: index[item.name] ?? "",
  }));

  const total = Math.max(documents.length, 1);
  const documentFrequency = new Map<string, number>();
  for (const token of tokens) {
    const match = matchers.get(token)!;
    let count = 0;
    for (const document of documents) {
      if (
        match(document.item.name).length > 0 ||
        match(document.item.description).length > 0 ||
        match(document.body).length > 0
      ) {
        count += 1;
      }
    }
    documentFrequency.set(token, count);
  }

  const results: RankedResult<T>[] = [];

  for (const document of documents) {
    const nameRanges: Array<[number, number]> = [];
    const descriptionRanges: Array<[number, number]> = [];
    let score = 0;
    let covered = 0;

    for (const token of tokens) {
      const match = matchers.get(token)!;
      const nameHits = match(document.item.name);
      const descriptionHits = match(document.item.description);
      const bodyHits = match(document.body);

      if (
        nameHits.length === 0 &&
        descriptionHits.length === 0 &&
        bodyHits.length === 0
      ) {
        continue;
      }

      // 单字只作为兜底：权重降到 0.3，主要靠二元组与完整短语。
      const weight = isUnitToken(token) ? 0.3 : 1;
      const frequency = documentFrequency.get(token) ?? 0;
      const idf = Math.log(1 + total / (1 + frequency));
      if (!isUnitToken(token) || primaryTokens.includes(token)) covered += 1;

      if (nameHits.length > 0) {
        nameRanges.push(...nameHits);
        score += (idf * 10 + 4) * weight;
      }
      if (descriptionHits.length > 0) {
        descriptionRanges.push(...descriptionHits);
        score += idf * 4 * weight;
      }
      if (bodyHits.length > 0) {
        score += idf * (1 + Math.log(bodyHits.length)) * weight;
      }
    }

    const hintBoost = hinted.get(document.item.name) ?? 0;
    score += hintBoost;

    if (score === 0) continue;

    if (document.item.name.toLowerCase() === normalized) {
      score += 60;
    } else if (document.item.name.toLowerCase().startsWith(normalized)) {
      score += 25;
    }

    score *= 1 + covered / primaryTokens.length;

    const matches: MatchRange[] = [];
    if (nameRanges.length > 0) {
      matches.push({ key: "name", indices: mergeRanges(nameRanges) });
    }
    if (descriptionRanges.length > 0) {
      matches.push({
        key: "description",
        indices: mergeRanges(descriptionRanges),
      });
    }

    results.push({ item: document.item, score, matches });
  }

  results.sort(
    (a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name),
  );

  return results.slice(0, limit);
}
