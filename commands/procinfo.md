procinfo
===

从 /proc 读取并汇总系统硬件与运行状态信息。

## 补充说明

**procinfo** 是早期 Linux 上常见的系统信息工具，读取 `/proc` 下的数据并以固定版式输出 CPU、内存、磁盘、中断、负载等概况。它曾随 `procinfo` 包安装，在 CentOS 5/6、Debian 老版本中很普及。

该工具已经很久没有活跃维护，在新内核上部分字段可能缺失或显示异常。现代系统通常改用 `lscpu`、`free`、`vmstat`、`iostat`、`lsblk`、`top` 等分工更明确的命令；需要一次看全时，`inxi -F` 或 `screenfetch` 也更实用。

procinfo 的输出是快照，不会自动刷新，配合 `watch` 才能持续观察。若系统未安装，Debian/Ubuntu 可尝试 `apt install procinfo`，部分新发行版仓库已移除该包。

### 语法

```shell
procinfo [选项]
```

### 实例

```shell
# 查看系统概况
procinfo

# 显示全部可用信息
procinfo -a

# 每 2 秒刷新一次
watch -n 2 procinfo

# 现代替代：CPU、内存、块设备分别查看
lscpu
free -h
lsblk -f

# 持续观察负载与内存变化
vmstat 2
```

### 参考链接

- https://packages.debian.org/search?keywords=procinfo
