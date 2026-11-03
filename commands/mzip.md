mzip
===

控制 ZIP/Jaz 驱动器的弹出与写保护（mtools 套件）。

## 补充说明

**mzip** 是 mtools 中面向 Iomega ZIP、Jaz 及兼容 ATAPI 驱动器的工具，用于弹出介质或设置写保护。它通过驱动器的特殊命令工作，而不是文件系统操作。

这类硬件在今天已很少见，普通 U 盘和移动硬盘不支持这些命令，运行时会报错。现代系统弹出可移动介质应使用 `udisksctl power-off`、`eject` 或在桌面环境中卸载后拔出。

只有在仍维护老式 ZIP/Jaz 设备、且内核识别到对应块设备时才需要 mzip。使用前确认盘符或设备映射正确，并确保没有挂载。

### 语法

```shell
mzip [-e] [-w] 盘符:
```

### 选项

- `-e`：弹出介质
- `-w`：设置写保护

### 实例

```shell
# 弹出 ZIP 盘
mzip -e a:

# 设置写保护，防止误写
mzip -w a:

# 现代 USB 存储的等价操作：先卸载再断电
udisksctl unmount -b /dev/sdb1
udisksctl power-off -b /dev/sdb
```

### 注意事项

- 仅支持 ZIP/Jaz 等特定 hardware，普通 U 盘会报“不支持的操作”。
- 弹出前必须卸载，否则可能丢失缓存中的数据。
- 写保护开关在部分设备上是物理的，软件设置未必生效。

### 参考链接

- https://man7.org/linux/man-pages/man1/mzip.1.html
- https://www.gnu.org/software/mtools/manual/mtools.html
