mcd
===

切换 MS-DOS 磁盘上的当前目录

## 补充说明

**mcd** 是 mtools 的命令之一，用于改变 mtools 会话中“当前 DOS 目录”，只影响后续 mtools 命令的默认路径，不改变 shell 的工作目录。mtools 会在配置文件中记录当前驱动器与目录。

它常用于脚本中先 `mcd` 再执行 `mcopy`、`mdir`，减少重复书写完整路径。路径使用 DOS 风格反斜杠或正斜杠均可。

注意 mcd 不会挂载文件系统，也不能用普通 `cd` 替代；shell 的 `cd` 无法进入 FAT 镜像内部。

### 语法

```shell
mcd [驱动器:][路径]
```

### 实例

```shell
# 进入 a: 盘的 DOS 目录
mcd a:\DOS

# 进入后直接列目录
mcd a:\TOOLS && mdir

# 切换到根目录
mcd a:\

# 在镜像文件中切换目录
mcd -i disk.img ::/etc

# 确认当前目录内容
mdir
```

### 参考链接

- https://www.gnu.org/software/mtools/manual/mtools.html
