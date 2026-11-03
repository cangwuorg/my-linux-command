mdel
===

删除 MS-DOS 文件系统中的文件

## 补充说明

**mdel** 是 mtools 套件中的删除命令，用于删除 FAT 设备或镜像上的文件，支持 DOS 通配符（`*`、`?`）。它不进入回收站，删除后只能依赖文件系统恢复工具。

路径写法为 `驱动器:文件`，操作镜像文件时配合 `-i` 和 `::` 路径。删除前建议先用 `mdir` 确认匹配到的文件，避免通配符误删。

该命令只处理 FAT 文件系统，不适用于 ext4、XFS 等 Linux 原生文件系统。

### 语法

```shell
mdel [-v] DOS文件...
```

### 选项

- `-v`：显示删除的文件名

### 实例

```shell
# 删除单个文件
mdel a:OLD.TXT

# 使用通配符批量删除
mdel a:*.BAK

# 删除镜像中的文件
mdel -i disk.img ::TEMP.LOG

# 删除后确认目录内容
mdir a:
```

### 参考链接

- https://www.gnu.org/software/mtools/manual/mtools.html
