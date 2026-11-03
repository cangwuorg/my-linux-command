paru
===

Rust 编写的 AUR 助手，支持并行下载

## 补充说明

**paru** 是使用 Rust 编写的 AUR 助手，API 兼容 `pacman`，默认启用并行包下载、支持 `--aur` 筛选、提供 `paru -Syu --devel` 等进阶用法。在 Arch 社区与 yay 并列，更为主流。

安装：

```bash
sudo pacman -S --needed base-devel
git clone https://aur.archlinux.org/paru.git
cd paru
makepkg -si
```

## 常用命令

| 命令 | 作用 |
|---|---|
| `paru -S <包>` | 安装（自动从 AUR 拉取） |
| `paru -Syu` | 全局升级 |
| `paru -Ss <关键词>` | 搜索 |
| `paru -Qtdq` | 列孤儿包 |
| `paru -Rns <包>` | 卸载 |
| `paru --aur -Si <包>` | 只查 AUR 的详细信息 |

AUR 与官方源可混合安装，例如：

```bash
paru -S code google-chrome
```

## 实例

```bash
paru -Syu          # 全量升级
paru -S nerd-fonts-jetbrains-mono
paru -Qtdq | paru -Rs -   # 清理孤儿包
```

## 参考链接

- 项目主页：https://github.com/Morganamilo/paru
