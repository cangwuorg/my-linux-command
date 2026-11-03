import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(siteDir, "..");
const commandsDir = path.join(repoRoot, "commands");
const dataDir = path.join(siteDir, "src", "data");
const contentPath = path.join(dataDir, "command-content.json");
const searchIndexPath = path.join(siteDir, "public", "search-index.json");

const categories = JSON.parse(
  fs.readFileSync(path.join(dataDir, "categories.json"), "utf8"),
);

const CATEGORY_NAMES = {
  文件管理: [
    "badblocks", "basename", "blkid", "blockdev", "convertquota", "cp", "dd",
    "df", "dirname", "du", "e2fsck", "e2label", "edquota", "file", "find",
    "findfs", "fsck", "install", "ln", "locate", "losetup", "ls",
    "lsblk", "mkdir", "mke2fs", "mkfs", "mkswap", "mktemp", "mount", "mtools",
    "mv", "ncdu", "parted", "partprobe", "pathchk", "quota", "quotacheck",
    "quotaoff", "quotaon", "realpath", "rename", "repquota", "resize", "rm",
    "rmdir", "slocate", "stat", "swapon", "swapoff", "tempfile", "touch",
    "tree", "umount", "unlink", "updatedb", "vdfuse", "whereis", "which",
  ],
  文本处理: [
    "ack", "ag", "awk", "base64", "cat", "cksum", "cmp", "col", "colrm",
    "column", "comm", "csplit", "cut", "diff", "diff3", "diffstat", "dos2unix", "egrep",
    "expand", "fgrep", "figlet", "fmt", "fold", "grep", "head", "hexdump",
    "iconv", "indent", "ispell", "join", "jq", "less", "look", "md5sum",
    "more", "nl", "od", "paste", "patch", "pr", "pv", "rev", "sed", "seq",
    "sha256sum", "shuf", "sort", "spell", "split", "strings", "sum", "tac",
    "tail", "tailf", "tee", "tr", "unexpand", "uniq", "wc", "xargs",
  ],
  网络: [
    "ab", "apachectl", "arp", "arpd", "arping", "arptables", "arpwatch",
    "axel", "bye", "clockdiff", "cu", "curl", "dhclient", "dhcpd", "dhcrelay",
    "dig", "dnsdomainname", "domainname", "elinks", "elm", "ethtool", "lnstat", "pssh",
    "exportfs", "finger", "firewall-cmd", "firewalld", "fping", "ftp",
    "ftpcount", "ftpshut", "ftptop", "ftpwho", "hcitool", "host", "hping3",
    "htdigest", "htpasswd", "ifcfg", "ifconfig", "ifdown", "ifstat", "iftop",
    "ifup", "ip", "ip6tables", "ip6tables-restore", "ip6tables-save", "ipcalc",
    "iperf", "iptables", "iptables-restore", "iptables-save", "iptraf",
    "iptstate", "jwhois", "l2ping", "lftp", "lftpget", "lynx", "mail", "mailq",
    "mailstat", "mii-tool", "mkcert", "mtr", "named-checkzone", "nc", "ncftp",
    "nethogs", "netstat", "nfsstat", "ngrep", "nisdomainname", "nmap", "nmcli",
    "nmtui", "nslookup", "nstat", "ntpdate", "openssl", "pfctl", "ping",
    "ping6", "ppp-off", "rcp", "rexec", "rlogin", "route", "rsh", "rsync",
    "scp", "sendmail", "sftp", "sftp-server", "showmount", "smbclient",
    "speedtest-cli", "squid", "squidclient", "ss", "ssh", "ssh-add",
    "ssh-agent", "ssh-copy-id", "ssh-keygen", "ssh-keyscan", "sshd",
    "sshpass", "talk", "tcpdump", "tcpreplay", "telnet", "tftp", "tracepath",
    "traceroute", "ufw", "usernetctl", "uucico", "uupick", "uuto", "wget",
    "ypdomainname",
  ],
  系统管理: [
    "accept", "arch", "at", "atop", "atq", "atrm", "batch", "beep", "cal",
    "cancel", "cdrecord", "chkconfig", "chroot", "clear", "clock",
    "consoletype", "crontab", "cupsdisable", "cupsenable", "date", "depmod",
    "dircolors", "dmesg", "dmidecode", "dstat", "eject", "free", "fuser",
    "get_module",
    "gpg", "gpm", "grub", "grub2-mkconfig", "grub2-set-default", "halt",
    "docker", "kubectl", "lsb_release", "nohup", "setpci", "strace",
    "hdparm", "hostid", "hostname", "hostnamectl", "htop", "hwclock", "init",
    "inotifywait", "insmod", "iostat", "iotop", "ipcrm", "ipcs", "iscsiadm",
    "journalctl", "kexec", "kernelversion", "kill", "killall", "ld",
    "ldconfig", "ldd", "lilo", "logrotate", "logsave", "logwatch", "lp",
    "lpadmin", "lpc", "lpq", "lpr", "lprm", "lpstat", "lsmod", "lsof", "lspci",
    "lscpu", "lsusb", "lvcreate", "lvdisplay", "lvextend", "lvreduce",
    "lvremove", "lvresize", "lvscan", "mkbootdisk", "mkinitrd", "modetest",
    "modinfo", "modprobe", "mpstat", "neofetch", "nice", "nproc", "ntsysv",
    "pgrep", "pidof", "pidstat", "pkill", "pmap", "poweroff", "prtstat", "ps",
    "pstack", "pstree", "pvchange", "pvck", "pvcreate", "pvdisplay",
    "pvremove", "pvs", "pvscan", "pwdx", "rcconf", "reboot", "reject",
    "renice", "rmmod", "runlevel", "sar", "screen", "script", "scriptreplay",
    "service", "setsid", "shutdown", "skill", "slabtop", "sleep",
    "smartmontools", "sosreport", "startx", "stty", "supervisord",
    "sync", "sysctl", "syslog", "systemctl", "systool", "telinit", "time",
    "timedatectl", "tload", "tmux", "top", "tput", "tty", "uname", "uptime",
    "vgchange", "vgconvert", "vgcreate", "vgdisplay", "vgextend", "vgreduce",
    "vgremove", "vgrename", "vgscan", "vmstat", "volname", "w", "wall",
    "watch", "write", "xauth", "xclip", "xhost", "xinit", "xlsatoms",
    "xlsclients", "xlsfonts", "xrandr", "xset",
  ],
  压缩备份: [
    "7z", "ar", "arj", "bunzip2", "bzcat", "bzcmp", "bzdiff", "bzgrep",
    "bzless", "bzmore", "bzip2", "bzip2recover", "compress", "cpio", "dump",
    "gunzip", "gzip", "gzexe", "lha", "mkisofs", "pigz", "restore", "tar",
    "unarj", "uncompress", "unrar", "unzip", "xz", "zcat", "zfore", "zip",
    "zipinfo", "zipsplit", "znew",
  ],
  用户权限: [
    "chage", "chattr", "chcon", "chfn", "chgrp", "chmod", "chown", "chpasswd",
    "chsh", "getcap", "getent", "getfacl", "getenforce", "getsebool",
    "gpasswd", "groupadd", "groupdel", "groupmems", "groupmod", "groups", "id",
    "last", "lastb", "lastlog", "login", "logname", "lsattr", "newusers",
    "nologin", "passwd", "pkexec", "pwck", "pwconv", "grpck", "grpconv",
    "grpunconv", "pwunconv", "restorecon", "seinfo", "semanage", "sesearch",
    "setfacl", "setsebool", "su", "sudo", "useradd", "userdel", "usermod",
    "users", "whoami",
  ],
  软件包: [
    "apk", "apt-get", "apt-key", "apt-sortpkgs", "aptitude", "createrepo",
    "dnf", "dpkg", "dpkg-deb", "dpkg-divert", "dpkg-preconfigure",
    "dpkg-query", "dpkg-reconfigure", "dpkg-split", "dpkg-statoverride",
    "dpkg-trigger", "pacman", "pip", "reposync", "rpm", "rpm2cpio", "rpmbuild",
    "rpmdb", "rpmquery", "rpmsign", "rpmverify", "yum",
  ],
  编辑器: ["ed", "emacs", "jed", "joe", "nano", "pico", "vi"],
  Shell内建: [
    "alias", "bg", "bind", "break", "builtin", "cd", "command",
    "compgen", "complete", "continue", "declare", "dirs", "disown", "dris",
    "echo", "enable", "env", "eval", "exec", "exit", "export", "expr", "false",
    "fc", "fg", "fishshell", "getopts", "hash", "help", "history", "jobs", "let",
    "local",
    "logout", "mapfile", "popd", "printf", "pushd", "pwd", "read", "readonly",
    "return", "set", "sh", "shift", "shopt", "source", "suspend", "test", "times",
    "trap", "true", "type", "typeset", "ulimit", "umask", "unalias", "unset",
    "wait",
  ],
};

// 补充命令的分类（2026-11 新增的 239 篇文档）
const NEW_COMMAND_CATEGORIES = {
  文件管理: [
    "access", "cfdisk", "ddrescue", "ddrescuelog", "dir", "dosfsck",
    "dumpe2fs", "fdformat", "fsck.ext2", "fsck.minix", "gparted", "link",
    "mc", "mkdosfs", "mkfifo", "mkfile", "mkfs.ext2", "mkfs.minix",
    "mkfs.msdos", "mkfs.xfs", "readlink", "sfdisk", "symlinks", "vdir", "everything",
    "mattrib", "mbadblocks", "mcd", "mcopy", "mdel", "mdeltree", "mdir",
    "mdu", "mformat", "mlabel", "mmd", "mmount", "mmove", "mmv",
    "mpartition", "mrd", "mread", "mren", "mshowfat", "mtoolstest", "mzip",
  ],
  文本处理: [
    "aspell", "banner", "base32", "colcrt", "gawk", "gs", "import",
    "mandoc", "most", "sdiff", "tsort", "uuencode", "uudecode", "xxd",
  ],
  网络: [
    "dip", "exim", "httpd", "iptraf-ng", "iw", "iwconfig", "mailx", "mutt",
    "newaliases", "nft", "nload", "postfix", "pppstats", "rdate", "sntp",
    "ssmtp", "uulog", "uuname", "vnstat", "whois", "ytalk", "iwctl",
    "wifi",
  ],
  系统管理: [
    "acpi", "acpid", "apmd", "atd", "chvt", "cron", "cupsd", "disable",
    "dracut", "efibootmgr", "efivar", "fbset", "fc-cache", "fc-list",
    "faillog", "getty", "agetty", "mingetty", "glances", "grub-editenv",
    "grub-install", "grub-mkconfig", "grub-reboot", "grub-set-default",
    "grub2-install", "grub2-mkpasswd-pbkdf2", "grub2-set-password",
    "grub2-setpassword", "grubby", "ionice", "klist", "loadkeys", "locale",
    "localectl", "lpd", "lprint", "lprintd", "lprintq", "lshw", "lvs",
    "mdadm", "mkinitcpio", "mokutil", "notify-send", "pm-hibernate",
    "pm-suspend", "pm-suspend-hybrid", "procinfo", "psnice", "reset",
    "setconsole", "setleds", "setserial", "showkey", "sl", "spd-say",
    "swatch", "systemd-resolve", "timeout", "update-grub", "update-initramfs",
    "update-rc.d", "uuidgen", "vgs", "vlock", "wg", "xfs_growfs",
    "xeyes", "zdump", "cmatrix", "lndir", "amixer", "aumix", "info", "man",
    "whatis", "tldr", "minicom", "mysqldump", "mysqlshow", "printcap", "ram",
    "tabs", "wl-copy", "wl-paste", "docker-compose", "arch-chroot",
    "archinstall", "genfstab", "pacstrap",
  ],
  云原生: [
    "kind", "minikube", "k9s", "kustomize", "helmfile", "argocd", "skopeo",
    "buildah", "nerdctl", "crane", "dive", "lazydocker", "terraform",
    "ansible-playbook", "vagrant", "colima", "distrobox",
  ],
  用户权限: ["adduser", "deluser", "newgrp", "pinky", "rwho", "vipw", "visudo"],
  软件包: [
    "apt", "apt-cache", "emerge", "flatpak", "repoquery", "snap",
    "yumdownloader", "zypper", "archlinux-mirrors", "checkupdates",
    "makepkg", "pacman-key", "paccache", "paru", "rankmirrors",
    "reflector", "yay",
  ],
  压缩备份: [
    "lzip", "lzma", "lzop", "pax", "rar", "rmt", "unshar", "zdiff",
    "zgrep", "zless", "zstd",
  ],
  编辑器: ["vim", "vimtutor"],
  Shell内建: ["bash", "printenv", "readarray"],
  开发工具: [
    "aclocal", "addr2line", "ansible", "as", "autoconf", "autoheader",
    "automake", "autoreconf", "autoupdate", "bison", "cc", "cmake", "cpp",
    "cscope", "ctags", "cvs", "expect", "g++", "gcc", "gcov", "gdb", "git",
    "make", "perl", "php", "protoize", "python", "ranlib", "svn",
  ],
};

for (const [category, names] of Object.entries(NEW_COMMAND_CATEGORIES)) {
  if (!CATEGORY_NAMES[category]) CATEGORY_NAMES[category] = [];
  CATEGORY_NAMES[category].push(...names);
}

const exactCategory = new Map();
for (const category of categories) {
  for (const name of CATEGORY_NAMES[category] ?? []) {
    if (exactCategory.has(name)) {
      throw new Error(`命令 ${name} 被重复分类到 ${exactCategory.get(name)} 与 ${category}`);
    }
    exactCategory.set(name, category);
  }
}

const FALLBACK_RULES = [
  [/^(?:lv|vg|pv)[a-z0-9]+$/, "系统管理"],
  [/^(?:apt|dpkg|rpm|yum|dnf)/, "软件包"],
  [/^(?:ssh|scp|sftp|ftp)/, "网络"],
  [/^(?:ip6?tables|firewall|ufw)/, "网络"],
  [/^(?:mkfs|fsck|e2fs|quota)/, "文件管理"],
  [/^(?:bz|gz|zip|xz)/, "压缩备份"],
  [/^(?:cups|lp)/, "系统管理"],
  [/^grub/, "系统管理"],
  [/^(?:x|X)/, "系统管理"],
];

const DESCRIPTION_RULES = [
  [/压缩|归档|解压|压缩包|光盘镜像/, "压缩备份"],
  [/防火墙|网络|端口|数据包|域名|DNS|HTTP|FTP|SSH|套接字|socket/i, "网络"],
  [/用户|用户组|权限|所有者|密码|账户/, "用户权限"],
  [/软件包|安装包|包管理|软件仓库/, "软件包"],
  [/编辑器|文本编辑/, "编辑器"],
  [/shell\s*内建|shell内建|内建命令/i, "Shell内建"],
  [/磁盘|分区|文件系统|挂载|块设备/, "文件管理"],
  [/进程|服务|内核|系统日志|守护进程|系统信息/, "系统管理"],
  [/文本|字符串|正则|字符|编码|行处理/, "文本处理"],
  [/文件|目录/, "文件管理"],
];

function inferCategory(name, description) {
  const exact = exactCategory.get(name);
  if (exact) return exact;
  for (const [pattern, category] of FALLBACK_RULES) {
    if (pattern.test(name)) return category;
  }
  for (const [pattern, category] of DESCRIPTION_RULES) {
    if (pattern.test(description)) return category;
  }
  return "其他";
}

function cleanDescription(markdown) {
  return markdown
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// 供搜索使用的纯文本：去掉代码块与 Markdown 标记，限制长度控制加载体积。
function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/^\s{0,3}>\s*/gm, "")
    .replace(/^\s{0,3}(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[|*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1200);
}

function parseDocument(source) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const separatorIndex = lines.findIndex((line) => /^=+\s*$/.test(line.trim()));
  if (separatorIndex === -1) return { description: "", body: source };
  const descriptionLine = lines
    .slice(separatorIndex + 1)
    .find((line) => line.trim());
  return {
    description: cleanDescription(descriptionLine ?? ""),
    body: source,
  };
}

if (!fs.existsSync(commandsDir)) {
  throw new Error(`未找到命令目录：${commandsDir}`);
}

const files = fs
  .readdirSync(commandsDir)
  .filter((file) => file.endsWith(".md"))
  .sort((a, b) => a.localeCompare(b, "en"));

fs.rmSync(contentPath, { force: true });
fs.rmSync(path.join(dataDir, "command-content"), {
  recursive: true,
  force: true,
});
fs.mkdirSync(path.dirname(contentPath), { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

const commands = [];
const contents = {};
const searchContents = {};
const warnings = [];

for (const file of files) {
  const name = file.slice(0, -3);
  const source = fs.readFileSync(path.join(commandsDir, file), "utf8");
  const { description } = parseDocument(source);
  if (!description) warnings.push(`${file} 缺少一句话描述`);
  commands.push({
    name,
    description: description || "暂无描述",
    category: inferCategory(name, description),
  });
  contents[name] = source;
  searchContents[name] = plainText(source);
}

commands.sort((a, b) => a.name.localeCompare(b.name, "en"));

const outputPath = path.join(dataDir, "commands.json");
fs.writeFileSync(outputPath, `${JSON.stringify(commands, null, 2)}\n`);
fs.writeFileSync(contentPath, JSON.stringify(contents));
fs.mkdirSync(path.dirname(searchIndexPath), { recursive: true });
fs.writeFileSync(searchIndexPath, JSON.stringify(searchContents));

const counts = new Map(categories.map((category) => [category, 0]));
for (const command of commands) {
  counts.set(command.category, (counts.get(command.category) ?? 0) + 1);
}

console.log(`已生成 ${commands.length} 条命令`);
console.log(`索引：${path.relative(siteDir, outputPath)}`);
console.log(`文档：${path.relative(siteDir, contentPath)}`);
console.log(
  `搜索索引：${path.relative(siteDir, searchIndexPath)}（${(
    fs.statSync(searchIndexPath).size / 1024
  ).toFixed(0)} KB）`,
);
console.log(
  categories.map((category) => `${category} ${counts.get(category)}`).join(" · "),
);

const other = commands.filter((command) => command.category === "其他");
if (other.length > 0) {
  console.log(`未归类（其他）：${other.map((command) => command.name).join(", ")}`);
}
if (warnings.length > 0) {
  console.warn(`警告：${warnings.join("；")}`);
}
if (commands.length < 600) {
  throw new Error(`命令数量不足：${commands.length}，预期至少 600 条`);
}
