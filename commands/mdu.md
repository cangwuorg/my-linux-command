mdu
===

统计 MS-DOS 目录占用的磁盘空间

## 补充说明

**mdu** 是 mtools 中的磁盘使用统计工具，类似 `du`，用于计算 FAT 目录及其子目录占用的簇数/空间。输出以簇为单位，便于估算软盘或小分区剩余容量。

常用 `-s` 只显示汇总，`-a` 同时列出每个文件。它只读取 FAT 元数据，不扫描文件内容，因此速度较快。

与 `du` 一样，统计结果受簇大小影响：小文件也会占用整个簇，实际磁盘占用可能明显大于文件长度。

### 语法

```shell
mdu [-a] [-s] DOS路径...
```

### 选项

- `-a`：显示每个文件的大小
- `-s`：只显示汇总

### 实例

```shell
# 统计 a: 根目录占用
mdu a:

# 只显示汇总
mdu -s a:\DATA

# 列出每个文件
mdu -a a:\DOCS

# 查看镜像中的目录
mdu -i disk.img ::/boot
```

### 参考链接

- https://www.gnu.org/software/mtools/manual/mtools.html
