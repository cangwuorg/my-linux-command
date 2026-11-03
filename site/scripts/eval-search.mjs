// 搜索评测：用“新手会怎么问”的自然语言查询检验 recall@8。
// 运行：node scripts/eval-search.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { rankCommands } from "../src/lib/search-rank.ts";

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`无法读取 ${file}：${error instanceof Error ? error.message : error}`);
  }
}

const commands = readJson(path.join(siteDir, "src/data/commands.json"));
const index = readJson(path.join(siteDir, "public/search-index.json"));
const known = new Set(commands.map((command) => command.name));

const CASES = [
  ["怎么复制文件", ["cp"]],
  ["移动文件", ["mv"]],
  ["重命名文件", ["mv", "rename"]],
  ["新建文件夹", ["mkdir"]],
  ["删除文件", ["rm"]],
  ["删除文件夹", ["rm", "rmdir"]],
  ["查看当前目录", ["pwd"]],
  ["列出文件", ["ls", "dir", "vdir"]],
  ["显示当前路径", ["pwd"]],
  ["查看文件内容", ["cat", "less", "more"]],
  ["翻页查看文件", ["less", "more"]],
  ["只看前几行", ["head"]],
  ["只看最后几行", ["tail"]],
  ["实时跟踪日志", ["tail", "journalctl"]],
  ["统计行数", ["wc"]],
  ["查找文件里的文字", ["grep", "ag", "ack"]],
  ["替换文本", ["sed"]],
  ["按列排序", ["sort"]],
  ["去重", ["uniq", "sort"]],
  ["提取第几列", ["cut", "awk"]],
  ["查找文件", ["find", "locate", "whereis"]],
  ["按名字找文件", ["find", "locate"]],
  ["找大文件", ["find", "du"]],
  ["查看目录大小", ["du", "ncdu"]],
  ["查看磁盘空间", ["df", "du"]],
  ["查看磁盘分区", ["lsblk", "fdisk", "parted", "sfdisk", "cfdisk"]],
  ["格式化分区", ["mkfs", "mke2fs", "cfdisk"]],
  ["挂载u盘", ["mount"]],
  ["卸载u盘", ["umount"]],
  ["查看挂载点", ["mount", "lsblk", "df"]],
  ["压缩文件夹", ["tar", "zip"]],
  ["打包", ["tar", "cpio"]],
  ["解压", ["tar", "unzip", "gunzip", "unrar"]],
  ["解压zip", ["unzip"]],
  ["解压tar.gz", ["tar", "gzip"]],
  ["查看压缩包内容", ["tar", "unzip", "zipinfo", "7z"]],
  ["查看进程", ["ps", "top", "pgrep", "htop"]],
  ["结束进程", ["kill", "killall", "pkill"]],
  ["强制结束进程", ["kill", "killall", "pkill"]],
  ["查看cpu占用", ["top", "htop", "ps", "mpstat"]],
  ["查看内存占用", ["free", "top", "vmstat"]],
  ["查看系统负载", ["uptime", "top", "w"]],
  ["后台运行", ["nohup", "screen", "tmux", "setsid"]],
  ["调整优先级", ["nice", "renice"]],
  ["查看开机多久", ["uptime", "who"]],
  ["查看系统版本", ["uname", "lsb_release", "hostnamectl"]],
  ["查看内核版本", ["uname"]],
  ["查看cpu信息", ["lscpu", "dmidecode"]],
  ["查看内存多大", ["free", "dmidecode"]],
  ["查看网卡", ["ip", "ifconfig", "ethtool", "lspci"]],
  ["查看显卡", ["lspci"]],
  ["查看系统架构", ["arch", "uname"]],
  ["添加用户", ["useradd", "adduser"]],
  ["删除用户", ["userdel", "deluser"]],
  ["修改密码", ["passwd", "chpasswd"]],
  ["切换用户", ["su", "sudo"]],
  ["修改文件所有者", ["chown"]],
  ["修改权限", ["chmod"]],
  ["给所有人可执行", ["chmod"]],
  ["设置只读", ["chmod"]],
  ["安装软件", ["apt", "dnf", "yum", "pacman", "zypper", "apk", "apt-get"]],
  ["卸载软件", ["apt", "dnf", "yum", "pacman", "apt-get"]],
  ["更新系统", ["apt", "dnf", "yum", "pacman", "zypper"]],
  ["查看已装软件", ["dpkg", "rpm", "pacman", "apt"]],
  ["搜索软件", ["apt-cache", "dnf", "yum", "pacman", "apk"]],
  ["清理缓存", ["apt-get", "dnf", "yum", "paccache", "pacman"]],
  ["下载文件", ["wget", "curl", "axel"]],
  ["断点续传", ["wget", "curl", "axel", "lftp"]],
  ["测试网络连通", ["ping", "fping", "tracepath"]],
  ["查看ip地址", ["ip", "ifconfig"]],
  ["查看网关", ["ip", "route", "netstat"]],
  ["查看dns", ["dig", "nslookup", "resolvectl", "host"]],
  ["查看端口", ["ss", "netstat", "lsof", "nmap"]],
  ["端口占用", ["ss", "netstat", "lsof", "fuser"]],
  ["监听端口", ["ss", "netstat", "nc"]],
  ["抓包", ["tcpdump", "ngrep"]],
  ["dns查询", ["dig", "nslookup", "host"]],
  ["路由追踪", ["traceroute", "tracepath", "mtr"]],
  ["远程登录", ["ssh", "telnet"]],
  ["传文件到服务器", ["scp", "rsync", "sftp"]],
  ["从服务器拉文件", ["scp", "rsync", "sftp"]],
  ["连接wifi", ["wifi", "nmcli", "nmtui", "iwctl", "iw"]],
  ["扫描wifi", ["wifi", "nmcli", "iw", "iwctl"]],
  ["查看wifi密码", ["wifi", "nmcli"]],
  ["无线网卡没网", ["wifi", "iwconfig", "iw"]],
  ["启动服务", ["systemctl", "service"]],
  ["停止服务", ["systemctl", "service"]],
  ["重启服务", ["systemctl", "service"]],
  ["查看服务状态", ["systemctl", "service"]],
  ["开机自启", ["systemctl", "chkconfig"]],
  ["开机自动挂载", ["mount", "fstab"]],
  ["定时执行", ["crontab", "at", "systemd"]],
  ["定时任务列表", ["crontab", "atq"]],
  ["查看系统日志", ["journalctl", "dmesg", "tail"]],
  ["查看内核日志", ["dmesg", "journalctl"]],
  ["错误日志", ["journalctl", "tail", "grep"]],
  ["开放端口", ["ufw", "firewall-cmd", "iptables", "nft"]],
  ["查看防火墙规则", ["iptables", "nft", "ufw", "firewall-cmd"]],
  ["生成密钥", ["ssh-keygen", "openssl", "gpg"]],
  ["加密文件", ["gpg", "openssl"]],
  ["命令历史", ["history"]],
  ["清屏", ["clear", "reset"]],
  ["查看别名", ["alias"]],
  ["设置别名", ["alias"]],
  ["导出变量", ["export"]],
  ["显示环境变量", ["env", "printenv", "export"]],
  ["立即生效配置", ["source"]],
  ["查看镜像", ["docker"]],
  ["搜索镜像", ["docker"]],
  ["拉取镜像", ["docker"]],
  ["删除镜像", ["docker"]],
  ["构建镜像", ["docker"]],
  ["导出镜像", ["docker"]],
  ["查看运行中的容器", ["docker"]],
  ["查看所有容器", ["docker"]],
  ["进入容器", ["docker"]],
  ["容器内执行命令", ["docker"]],
  ["查看容器日志", ["docker"]],
  ["复制文件进容器", ["docker"]],
  ["清理docker垃圾", ["docker"]],
  ["docker磁盘占用", ["docker"]],
  ["端口映射", ["docker"]],
  ["数据卷", ["docker"]],
  ["用compose启动", ["docker-compose"]],
  ["compose查看日志", ["docker-compose"]],
  ["compose重新构建", ["docker-compose"]],
  ["配置反向代理", ["nginx", "httpd", "apachectl"]],
  ["启动nginx", ["nginx", "apachectl"]],
  ["重载nginx配置", ["nginx", "apachectl"]],
  ["克隆仓库", ["git"]],
  ["提交代码", ["git"]],
  ["查看差异", ["git", "diff"]],
  ["切换分支", ["git"]],
  ["撤销修改", ["git"]],
];

let hits = 0;
let empty = 0;
const misses = [];

for (const [query, expected] of CASES) {
  const valid = expected.filter((name) => known.has(name));
  const results = rankCommands(commands, index, query, 8);
  if (results.length === 0) empty += 1;
  const names = results.map((result) => result.item.name);
  const hit = names.some((name) => valid.includes(name));
  if (hit) hits += 1;
  else misses.push({ query, expected: valid, got: names });
}

console.log(`用例：${CASES.length}`);
console.log(`命中@8：${hits}（${((hits / CASES.length) * 100).toFixed(1)}%）`);
console.log(`零结果：${empty}`);
if (misses.length > 0) {
  console.log("\n未命中：");
  for (const miss of misses) {
    console.log(
      `- ${miss.query} | 期望 ${miss.expected.join("/")} | 实际 ${miss.got.join(", ")}`,
    );
  }
}
