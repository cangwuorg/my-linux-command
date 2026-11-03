mdeltree
===

递归删除 MS-DOS 目录树

## 补充说明

**mdeltree** 来自 mtools，用于递归删除 DOS 目录及其全部子目录和文件，相当于 DOS 的 `deltree`。它会先进入目录逐层删除，再删除空目录本身。

该操作不可恢复，也不会二次确认，使用前务必确认路径。普通单文件删除用 `mdel`，删除空目录也可以用 `mrd`。

支持 DOS 通配符，也可以配合 `-i` 操作镜像文件。

### 语法

```shell
mdeltree [-v] DOS目录...
```

### 选项

- `-v`：显示正在删除的文件

### 实例

```shell
# 删除软盘上的整个 DATA 目录
mdeltree a:\DATA

# 显示删除过程
mdeltree -v a:\TEMP

# 删除镜像中的目录
mdeltree -i disk.img ::OLD

# 确认已删除
mdir a:\
```

### 参考链接

- https://www.gnu.org/software/mtools/manual/mtools.html
