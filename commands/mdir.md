mdir
===

列出 MS-DOS 目录内容

## 补充说明

**mdir** 是 mtools 的目录列表命令，类似 DOS 的 `dir`，可显示 FAT 设备或镜像中的文件、目录、大小、日期和属性。它不需要挂载，适合检查软盘、U 盘和磁盘镜像。

默认输出较宽，`-w` 使用宽格式（仅文件名），`-a` 显示隐藏文件，`-/` 递归列出子目录，`-f` 显示完整路径。

对镜像文件使用 `-i image.img`，路径部分用 `::` 开头，例如 `mdir -i disk.img ::/boot`。

### 语法

```shell
mdir [-w] [-a] [-f] [-/] DOS路径...
```

### 选项

- `-w`：宽格式，按列显示文件名
- `-a`：显示隐藏/系统文件
- `-f`：显示完整路径
- `-/`：递归列出子目录

### 实例

```shell
# 列出 a: 根目录
mdir a:

# 宽格式列出子目录
mdir -w a:\DOCS

# 包含隐藏文件
mdir -a a:

# 递归列出所有子目录
mdir -/ a:

# 查看镜像内容
mdir -i disk.img ::
```

### 参考链接

- https://www.gnu.org/software/mtools/manual/mtools.html
