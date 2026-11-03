gparted
===

图形化的磁盘分区编辑器

## 补充说明

**gparted** 是 GNOME Partition Editor，基于 libparted 的 GTK 图形前端，用于创建、删除、调整、移动、复制分区以及修改文件系统。它支持 ext2/3/4、xfs、btrfs、fat32、ntfs、exfat 等多种文件系统，具体可用的操作取决于系统里安装了哪些工具（如 `e2fsprogs`、`xfsprogs`、`btrfs-progs`、`ntfs-3g`）。

它只能修改块设备的分区表与文件系统，因此必须由 root 运行（通常通过 `sudo` 或 polkit 提权）。启动时可以指定设备，例如 `gparted /dev/sdb`，避免误操作系统盘。

重要注意事项：调整或移动分区会改写分区表，操作前务必备份数据；对挂载中的分区做改动通常被禁止，需要先卸载；涉及 Windows 双系统的 NTFS 分区时，应先关闭 Windows 快速启动与休眠。变更在点击“应用”前只是排队状态，可以随时撤销。

### 语法

```shell
gparted [选项] [设备]
```

### 选项

- `设备`：启动后直接选中的块设备，如 `/dev/sdb`
- `--help`：显示帮助
- `--version`：显示版本
- `--display=显示`：指定 X 显示
- `--smclient`：以 Session Manager 客户端方式运行（较少使用）

### 实例

```shell
# 安装（Debian/Ubuntu）
sudo apt install gparted

# 以 root 身份打开图形界面，管理第二块磁盘
sudo gparted /dev/sdb

# 查看磁盘与分区现状，确认设备名
lsblk -f
sudo fdisk -l

# 无图形环境时先转发 X11 再运行
ssh -X user@host sudo gparted /dev/sdb
```

无桌面环境时可改用命令行工具：`parted` 处理分区表，`mkfs.*` 创建文件系统，`resize2fs`/`xfs_growfs`/`btrfs filesystem resize` 调整大小。

### 参考链接

- https://gparted.org/
- https://gparted.org/display-doc.php?name=help-manual
