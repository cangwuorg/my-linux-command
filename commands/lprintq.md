lprintq
===

查看打印队列（lpq 的旧称）

## 补充说明

**lprintq** 是传统打印套件中查询队列的命令，作用相当于 `lpq`：列出等待打印的作业、作业号、所有者、大小和状态。现代 Linux 一般不提供这个名字，应使用 `lpq`（CUPS 兼容）或 `lpstat`。

CUPS 的 `lpq` 支持用 `-P` 指定打印机、用 `-a` 显示所有队列、用 `-l` 输出详情；`lpstat -o` 则列出所有未完成作业。

如果命令不存在，直接换用 lpq 即可，输出含义一致。

### 语法

```shell
lprintq [-P 打印机] [-a] [-l]
```

### 选项

- `-P <打印机>`：只显示指定队列
- `-a`：显示所有队列
- `-l`：显示详细信息

### 实例

```shell
# 查看默认队列
lprintq

# 查看所有打印队列
lprintq -a

# 现代系统的等价命令
lpq -a
lpstat -o

# 取消某个作业（先记下作业号）
cancel 42
```

### 参考链接

- https://manpages.debian.org/bookworm/cups-bsd/lpq.1.en.html
