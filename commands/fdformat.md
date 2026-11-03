fdformat
===

低级格式化软盘

## 补充说明

**fdformat** 是 util-linux 提供的软盘低级格式化工具，按指定磁道/扇区布局重写介质，之后通常还需 `mkfs` 创建文件系统。软盘在现代系统中已极少使用，较新的发行版可能不再默认提供该命令。

用法为 `fdformat /dev/fd0`，可加 `-n` 跳过校验。它只处理软盘设备，不能格式化硬盘或 U 盘；U 盘应使用 `mkfs.*`。设备节点需存在且未被挂载。

注意：低级格式化会清除介质上所有数据，操作前确认设备名。由于软驱硬件稀少，该命令更多出现在老文档中。若系统提示找不到命令，说明 util-linux 未安装完整或该工具已被移除。

低级格式化只重建磁道布局，不创建文件系统；完成后用 `mkfs.fat` 或 `mke2fs` 写入文件系统，再挂载使用。

### 语法

```shell
fdformat [选项] 设备
```

### 选项

- `-n` / `--no-verify`：格式化后不做校验；
- `--help`：显示帮助；
- `--version`：显示版本。

### 实例

```shell
# 低级格式化第一张软盘
sudo fdformat /dev/fd0

# 不校验，加快速度
sudo fdformat -n /dev/fd0

# 随后创建 FAT 文件系统
sudo mkfs.fat /dev/fd0

# 挂载并写入文件
sudo mount /dev/fd0 /mnt
```

### 参考链接

- https://man7.org/linux/man-pages/man8/fdformat.8.html
- https://man7.org/linux/man-pages/man8/mkfs.fat.8.html
