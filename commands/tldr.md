tldr
===

查看命令的社区维护简明示例页

## 补充说明

**tldr** 是 tldr-pages 项目的客户端，用“最常见的几个用法示例”代替冗长的 man 页。它的内容由社区维护，覆盖大量常用命令，适合快速回忆语法，而不是查阅完整选项说明。

tldr-pages 只提供页面数据，实际客户端有很多实现：Node 版 `tldr`、Python 版 `tldr`、Rust 版 `tealdeer`、Go 版等，命令名相同但部分选项拼写略有差异。页面首次使用时会下载并缓存在本地，之后可离线查看。

不同平台（Linux、macOS、Windows、Android）的示例可能不同，用 `--platform` 指定；中文页面用 `--language` 或客户端对应的语言选项。遇到客户端不认识的参数时，以该客户端 `--help` 为准。真正的完整语义仍应查 man 页。

### 语法

```shell
tldr [选项] 命令名
```

### 常见选项（因客户端而异）

- `--update` / `-u`：更新本地页面缓存
- `--list` / `-l`：列出本地已有页面的命令
- `--platform 平台`：指定 `linux`、`osx`、`windows` 等
- `--language 语言`：指定页面语言，如 `zh`
- `--help`：查看当前客户端支持的选项

### 实例

```shell
# 查看 tar 的常用示例
tldr tar

# 更新页面缓存
tldr --update

# 指定 Linux 平台
tldr --platform linux find

# 查看中文页面
tldr --language zh rsync

# 列出本地已有页面的命令
tldr --list
```

### 参考链接

- https://tldr.sh/
- https://github.com/tldr-pages/tldr
