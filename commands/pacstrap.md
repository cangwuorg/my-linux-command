pacstrap
===

向目标挂载点安装 Arch 根文件系统

## 补充说明

**pacstrap** 属于 `arch-install-scripts` 包，在全新安装 Arch Linux 时用于把 base 包组和内核等安装到目标磁盘分区（通常已挂载在 `/mnt`）。它同时会初始化镜像列表、密钥环等基础环境。

## 语法

```bash
pacstrap [参数] <目标目录> <软件包...>
```

## 常用参数

| 参数 | 作用 |
|---|---|
| `-K` | 同时初始化 pacman 密钥环（打 10，推荐） |
| `-i` | 交互式逐个确认安装 |
| `-N` | 跳过依赖完整性检查（不推荐） |
| `-c` | 保留软件包缓存 |

## 实例

最小安装（最常用）：

```bash
pacstrap -K /mnt base linux linux-firmware
```

再装常用组件：

```bash
pacstrap -K /mnt base linux linux-firmware base-devel vim networkmanager
```

> 安装完成后通常还要执行 `genfstab -U /mnt >> /mnt/etc/fstab` 生成 fstab，然后 `arch-chroot /mnt` 进入新系统配置。

## 参考链接

- Arch Wiki: https://wiki.archlinux.org/title/Installation_guide
