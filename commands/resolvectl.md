resolvectl
===

控制 systemd-resolved 域名解析与 DNS 配置。

## 补充说明

**resolvectl命令** 用于查询和管理 systemd-resolved 服务的 DNS 配置：查看每个链路（网卡）使用的 DNS 服务器、手动设 DNS、刷新缓存、查询单条记录。比直接改 `/etc/resolv.conf` 更可靠（systemd-resolved 管理下该文件是符号链接）。

### 语法

```shell
resolvectl [选项] 命令 [参数...]
```

### 命令

```shell
query NAME            查询域名解析
reverse ADDR          反向解析 IP
status [LINK...]      查看全局与各链路 DNS 配置（无参数为全部）
flush-cache [LINK]    清空 DNS 缓存
server DNS [LINK]     临时设置某链路的 DNS 服务器
domain DOMAIN [LINK]  设置某链路的搜索域
revert LINK           撤销对该链路的临时修改
dnssec MODE [LINK]    设置 DNSSEC 模式（yes/no/allow-downgrade）
log-level LEVEL       设置日志级别
```

### 实例

```shell
# 查看 VPS 当前 DNS 配置（每个网卡用哪些 DNS、DNSSEC、缓存状态）
resolvectl status

# 临时给 eth0 设 DNS（重启失效，持久配置用 netplan）
sudo resolvectl dns eth0 8.8.8.8 1.1.1.1

# 设置搜索域
sudo resolvectl domain eth0 example.com

# 解析异常先清缓存
sudo resolvectl flush-cache

# 查询域名与反向解析
resolvectl query example.com
resolvectl reverse 93.184.216.34

# 诊断 DNSSEC 校验失败
resolvectl query --legend=no example.com
```

### 注意

- 持久化 DNS 配置在 VPS 上走 netplan（networkd renderer 的 `nameservers:`），resolvectl 的修改是运行时临时的。
- 若系统没用 systemd-resolved（如部分 Debian 最小安装），此命令不存在，DNS 直接写在 `/etc/resolv.conf`。

### 参考链接

- https://www.freedesktop.org/software/systemd/man/resolvectl.html
