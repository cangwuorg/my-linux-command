archinstall
===

Arch Linux 官方交互式引导安装程序

## 补充说明

**archinstall** 是 Arch Linux 官方提供的脚本化安装程序，提供交互式菜单引导分区、文件系统、镜像源、用户与桌面环境，适合不想全程手打命令的用户。它生成并执行与「安装指南」等价的脚本，支持人工干预与无人值守配置。

## 安装与启动

从官方镜像引导进入 ISO 后：

```bash
pacman -Sy archinstall
archinstall
```

## 交互式操作

运行后按提示依次选择：

1. **镜像源**（Mirrors）：选 China 镜像加速。
2. **磁盘布局**（Disk layout）：可用 "Best-effort" 自动分区，也可 "Manual partitioning" 手工分区。
3. 根分区文件系统（ext4、btrfs、xfs 等）。
4. **引导程序**（Bootloader）：默认 systemd-boot（UEFI）或 GRUB。
5. **主机名、用户、密码**与 root 密码。
6. **Profile / 桌面环境**：可选 KDE、GNOME、xfce、Server 等。
7. 确认后回车执行安装。

装完提示 "Installation completed"，执行 `reboot` 进入新系统。

## 常见选项

| 选项 | 作用 |
|---|---|
| `--config <json>` | 用预设 JSON 配置无人值守安装 |
| `--disk-layout <json>` | 指定磁盘布局配置 |
| `--script` | 以脚本模式运行（可用于自动化） |
| `--dry-run` | 预演，只输出将执行的命令 |
| `--debug` | 输出调试信息 |

> 提示：安装前请确认磁盘上无需要保留的数据，archinstall 会根据所选布局覆写磁盘。

## 参考链接

- 项目主页：https://github.com/archlinux/archinstall
- Arch Wiki: https://wiki.archlinux.org/title/Archinstall
